import ClasesClient from '@/components/ClasesClient';
import { getGoogleReviewsStats } from '@/lib/googleReviews';

export const revalidate = 86400;

export const metadata = {
    title: { absolute: 'Clases Particulares de Magia Online 1 a 1 | Cartomagia' },
    description: 'Clases particulares de magia y cartomagia 1 a 1 online en directo con cámara cenital HD. Todos los niveles, packs desde 120€/mes o prueba de 1h (35€).',
    alternates: {
        canonical: 'https://angelruiz.world/clases',
    },
    openGraph: {
        url: 'https://angelruiz.world/clases',
        title: 'Clases Particulares de Magia Online 1 a 1 | Cartomagia',
        description: 'Clases particulares de magia y cartomagia 1 a 1 online en directo con cámara cenital HD. Todos los niveles, packs desde 120€/mes o prueba de 1h (35€).',
        images: [{ url: '/images/cartomagia-close-up-reina-corazones-angel-ruiz.webp', width: 1200, height: 630 }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Clases Particulares de Magia Online 1 a 1 | Cartomagia',
        description: 'Clases particulares de magia y cartomagia 1 a 1 online en directo con cámara cenital HD. Packs desde 120€/mes.',
        images: ['/images/cartomagia-close-up-reina-corazones-angel-ruiz.webp'],
    },
};

export default async function ClasesPage() {
    const reviewsStats = await getGoogleReviewsStats();
    const courseSchema = {
        "@type": "Course",
        "@id": "https://angelruiz.world/clases/#course",
        "name": "Clases de Magia y Cartomagia 1 a 1 Online",
        "description": "Formación particular individual online en cartomagia de autor, manipulación, psicología del engaño, hablar en público y montaje de espectáculos de magia.",
        "provider": {
            "@type": "Person",
            "@id": "https://angelruiz.world/#person",
            "name": "Ángel Ruiz",
            "jobTitle": "Mago e Ilusionista Profesional",
            "url": "https://angelruiz.world/sobre-mi"
        },
        "hasCourseInstance": {
            "@type": "CourseInstance",
            "courseMode": "Online",
            "courseWorkload": "Sesiones individuales 1 a 1 personalizadas",
            "inLanguage": "es-ES"
        }
    };

    const breadcrumbSchema = {
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
            { "@type": "ListItem", "position": 2, "name": "Clases de Magia", "item": "https://angelruiz.world/clases" }
        ]
    };

    return (
        <>
            <script 
                type="application/ld+json" 
                dangerouslySetInnerHTML={{ __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@graph": [
                        courseSchema,
                        breadcrumbSchema
                    ]
                }) }} 
            />
            <ClasesClient reviewsStats={reviewsStats} />
        </>
    );
}
