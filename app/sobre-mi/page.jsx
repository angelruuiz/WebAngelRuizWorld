import SobreMiClient from '@/components/SobreMiClient';
import Link from 'next/link';
import { getGoogleReviewsStats } from '@/lib/googleReviews';

export const revalidate = 86400;

export const metadata = {
    title: { absolute: 'Ángel Ruiz | Mago Profesional en Madrid (+12 Años)' },
    description: 'Conoce a Ángel Ruiz, mago profesional en Madrid formado con Dani DaOrtiz. Especialista en magia de cerca para bodas y empresas con +10 años de trayectoria (+12 años).',
    alternates: {
        canonical: 'https://angelruiz.world/sobre-mi',
    },
    openGraph: {
        url: 'https://angelruiz.world/sobre-mi',
        title: 'Ángel Ruiz, Mago Profesional en Madrid',
        description: 'Conoce a Ángel Ruiz, ilusionista especializado en magia de cerca para bodas y empresas.',
        images: [{ url: '/images/foto-bio.webp', width: 1200, height: 630 }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Ángel Ruiz, Mago Profesional en Madrid',
        description: 'Conoce a Ángel Ruiz, ilusionista especializado en magia de cerca para bodas y empresas.',
        images: ['/images/foto-bio.webp'],
    },
};

export default async function SobreMiPage() {
    const { ratingFormatted, reviewCount } = await getGoogleReviewsStats();
    const personSchema = {
        "@type": "Person",
        "@id": "https://angelruiz.world/#person",
        "name": "Ángel Ruiz",
        "jobTitle": "Mago e Ilusionista Profesional",
        "url": "https://angelruiz.world/sobre-mi",
        "image": "https://angelruiz.world/images/foto-bio.webp",
        "sameAs": [
            "https://instagram.com/angellruuiz",
            "https://tiktok.com/@angellruuiz",
            "https://youtube.com/@angellruuiz",
            "https://x.com/angellruuizz",
            "https://facebook.com/angellruuiz"
        ],
        "worksFor": {
            "@type": "ProfessionalService",
            "@id": "https://angelruiz.world/#organization",
            "name": "Ángel Ruiz | Mago e Ilusionista"
        },
        "knowsAbout": ["Magia de Cerca", "Cartomagia", "Ilusionismo Corporativo", "Magia para Bodas"],
        "alumniOf": {
            "@type": "EducationalOrganization",
            "name": "Escuela de Magia de Dani DaOrtiz",
            "url": "https://gkaps.com"
        },
        "areaServed": "Comunidad de Madrid"
    };

    const aboutPageSchema = {
        "@type": "AboutPage",
        "@id": "https://angelruiz.world/sobre-mi/#aboutpage",
        "url": "https://angelruiz.world/sobre-mi",
        "name": "Sobre Ángel Ruiz | Mago Profesional en Madrid",
        "description": "Biografía oficial, formación en la Escuela DaOrtiz y trayectoria de +12 años de Ángel Ruiz como ilusionista en Madrid.",
        "inLanguage": "es-ES",
        "mainEntity": {
            "@id": "https://angelruiz.world/#person"
        }
    };

    const breadcrumbSchema = {
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
            { "@type": "ListItem", "position": 2, "name": "Sobre Mí", "item": "https://angelruiz.world/sobre-mi" }
        ]
    };

    return (
        <>
            <link rel="preload" as="image" href="/images/foto-bio.webp" type="image/webp" fetchPriority="high" />

        <script 
            type="application/ld+json" 
            dangerouslySetInnerHTML={{ __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                    aboutPageSchema,
                    personSchema,
                    breadcrumbSchema
                ]
            }) }} 
        />
        <SobreMiClient>
            <div className="space-y-7 text-slate-200 text-sm sm:text-base leading-relaxed">
                {/* Manifiesto / Cita personal */}
                <div className="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-l-4 border-amber-400 border border-white/10 shadow-lg backdrop-blur-sm">
                    <p className="text-base sm:text-lg md:text-xl text-amber-300 font-[Cinzel] font-bold italic leading-snug">
                        "La magia de cerca no va de engañar a nadie: va de mirarnos a los ojos, romper el hielo con picardía y convertir a un grupo de desconocidos en cómplices."
                    </p>
                    <p className="text-xs uppercase tracking-widest text-slate-300 mt-3 font-medium">
                        — Ángel Ruiz · Mago en Madrid
                    </p>
                </div>

                {/* Historia personal en primera persona */}
                <div className="space-y-4 text-slate-200 font-light">
                    <p className="text-base sm:text-lg leading-relaxed">
                        Empecé en la magia con <strong className="text-amber-300 font-semibold">ocho años</strong>, casi por casualidad, y desde entonces nunca he soltado una baraja. Lo que empezó como curiosidad de niño se convirtió en mi forma favorita de conectar con las personas: ver cómo alguien pasa de la desconfianza a soltar una carcajada o quedarse sin palabras a treinta centímetros de distancia sigue siendo lo que más disfruto de este oficio.
                    </p>

                    <p className="leading-relaxed">
                        Llevo <strong className="text-amber-300 font-semibold">+12 años</strong> trabajando como <Link href="/mago-madrid" className="text-amber-400 hover:underline font-medium">mago en Madrid</Link>, siempre lejos de la chistera y el escenario distante. Mi terreno es la <Link href="/mago-close-up-madrid" className="text-amber-400 hover:underline font-medium">magia de cerca (close-up)</Link>: en un cóctel, alrededor de una mesa o de pie entre corrillos, donde la magia ocurre literalmente en tus propias manos.
                    </p>

                    <p className="leading-relaxed">
                        Me formé en la <strong>Escuela de Magia de Dani DaOrtiz</strong>, referente mundial en <Link href="/mago-cartomagia-madrid" className="text-amber-400 hover:underline font-medium">cartomagia</Link>. De ahí viene mi estilo propio: directo, psicológico, con ritmo ágil y ese toque pícaro y cercano que hace que la gente se relaje, participe y lo pase bien sin sentirse jamás puesta en ridículo.
                    </p>
                </div>

                {/* 4 Señas de Identidad / Credenciales en Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-amber-400/30 transition-colors">
                        <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
                            ✦ Cercano y Participativo
                        </span>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                            Humor natural, complicidad e interacción continua. Rompo el hielo haciendo partícipes a todos los invitados desde el primer minuto.
                        </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-amber-400/30 transition-colors">
                        <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
                            ✦ Bodas y Empresas
                        </span>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                            Especializado en <Link href="/particulares/bodas" className="text-amber-400 hover:underline font-normal">magia para bodas</Link> y <Link href="/empresas" className="text-amber-400 hover:underline font-normal">eventos de empresa</Link> donde lo importante es que la gente disfrute y conecte.
                        </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-amber-400/30 transition-colors">
                        <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
                            ✦ Escuela DaOrtiz
                        </span>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                            Cartomagia directa y sin artificios: solo una baraja, psicología y atención al detalle para que lo imposible pase en tus manos.
                        </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-amber-400/30 transition-colors">
                        <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
                            ✦ Madrid & Sierra Noroeste
                        </span>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                            Con base en <Link href="/mago-torrelodones" className="text-amber-400 hover:underline font-normal">Torrelodones</Link>, me desplazo a fincas, hoteles, restaurantes y oficinas de toda la Comunidad de Madrid.
                        </p>
                    </div>
                </div>

                {/* Métricas / Social Proof */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-6 text-xs text-slate-200">
                        <div>
                            <span className="text-amber-400 font-bold text-lg block font-[Cinzel]">+12 Años</span>
                            <span className="text-slate-300 text-xs uppercase tracking-wider">Haciendo Magia</span>
                        </div>
                        <div className="w-[1px] h-8 bg-white/15 hidden sm:block" />
                        <div>
                            <span className="text-amber-400 font-bold text-lg block font-[Cinzel]">{ratingFormatted} ★★★★★</span>
                            <span className="text-slate-300 text-xs uppercase tracking-wider">{reviewCount} Reseñas Google</span>
                        </div>
                        <div className="w-[1px] h-8 bg-white/15 hidden sm:block" />
                        <div>
                            <span className="text-amber-400 font-bold text-lg block font-[Cinzel]">0% Intermediarios</span>
                            <span className="text-slate-300 text-xs uppercase tracking-wider">Trato Directo</span>
                        </div>
                    </div>
                </div>
            </div>
        </SobreMiClient>
        </>
    );
}

