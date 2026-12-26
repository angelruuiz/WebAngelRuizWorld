/**
 * Obtiene la puntuación media y el número exacto de reseñas desde Google Places API (New).
 * - Se cachea automáticamente durante 24 horas (86400 s) usando Next.js Data Cache / ISR.
 * - Solo pide los campos `rating` y `userRatingCount` (~30 llamadas/mes = 0 €/mes).
 * - Si faltan variables de entorno o hay un error de red/cuota, devuelve valores seguros de respaldo.
 */

export const REVIEWS_REVALIDATE_SECONDS = 86400; // 1 vez al día (24 horas)

export const DEFAULT_REVIEWS_STATS = Object.freeze({
    rating: 5.0,
    ratingFormatted: '5.0',
    reviewCount: 79,
    source: 'fallback',
});

/**
 * @returns {Promise<{ rating: number, ratingFormatted: string, reviewCount: number, source: 'google-places' | 'fallback' }>}
 */
export async function getGoogleReviewsStats() {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
    const placeId = process.env.GOOGLE_PLACE_ID?.trim();

    if (!apiKey || !placeId) {
        return { ...DEFAULT_REVIEWS_STATS };
    }

    try {
        const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'X-Goog-Api-Key': apiKey,
                'X-Goog-FieldMask': 'rating,userRatingCount',
            },
            next: {
                revalidate: REVIEWS_REVALIDATE_SECONDS,
                tags: ['google-reviews'],
            },
            signal: AbortSignal.timeout(5000),
        });

        if (!response.ok) {
            console.error(`[googleReviews] Places API error: ${response.status} ${response.statusText}`);
            return { ...DEFAULT_REVIEWS_STATS };
        }

        const data = await response.json();
        const rating = typeof data.rating === 'number' && data.rating > 0 ? data.rating : DEFAULT_REVIEWS_STATS.rating;
        const reviewCount =
            typeof data.userRatingCount === 'number' && data.userRatingCount > 0
                ? Math.round(data.userRatingCount)
                : DEFAULT_REVIEWS_STATS.reviewCount;

        return {
            rating,
            ratingFormatted: rating.toFixed(1),
            reviewCount,
            source: 'google-places',
        };
    } catch (error) {
        console.error('[googleReviews] Failed to fetch Google Places stats:', error?.message || error);
        return { ...DEFAULT_REVIEWS_STATS };
    }
}

/**
 * Reemplaza menciones estáticas de "+60 reseñas" / "+60 opiniones" en textos de plantillas
 * por el número exacto obtenido desde Google Places API.
 *
 * @param {string | undefined} text
 * @param {number} reviewCount
 * @returns {string}
 */
export function replaceReviewCountInText(text, reviewCount) {
    if (typeof text !== 'string' || !text) return text || '';
    const count = typeof reviewCount === 'number' && reviewCount > 0 ? reviewCount : DEFAULT_REVIEWS_STATS.reviewCount;
    return text.replace(/\+?\d+\s+(reseñas|opiniones)/gi, `${count} $1`);
}

/**
 * Calcula automáticamente los años exactos de trayectoria desde marzo de 2014
 * (12 años en diciembre 2026 -> pasa solo a 13 años en marzo 2027 con ISR diario).
 */
export function getExperienceYears(now = new Date()) {
    const startYear = 2014;
    const startMonth = 2; // marzo (0-indexed)
    let years = now.getFullYear() - startYear;
    if (now.getMonth() < startMonth) {
        years -= 1;
    }
    return Math.max(12, years);
}
