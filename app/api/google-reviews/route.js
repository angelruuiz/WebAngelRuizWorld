import { NextResponse } from 'next/server';
import { getGoogleReviewsStats, REVIEWS_REVALIDATE_SECONDS } from '@/lib/googleReviews';

export const revalidate = 86400;

export async function GET() {
    const stats = await getGoogleReviewsStats();

    return NextResponse.json(stats, {
        headers: {
            'Cache-Control': `public, s-maxage=${REVIEWS_REVALIDATE_SECONDS}, stale-while-revalidate=3600`,
        },
    });
}
