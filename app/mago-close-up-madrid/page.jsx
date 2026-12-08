import dynamic from 'next/dynamic';
import Image from 'next/image';
import FAQItem from '@/components/FAQItem';
import Link from 'next/link';
import NavFooterClient from '@/components/NavFooterClient';
import Breadcrumbs from '@/components/Breadcrumbs';

const ContactButtonClient = dynamic(() => import('@/components/ContactButtonClient'), { ssr: false });
const MagicCursor = dynamic(() => import('@/components/VisualEffects').then(mod => mod.MagicCursor), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/VisualEffects').then(mod => mod.ParticleBackground), { ssr: false });
const BioCarousel = dynamic(() => import('@/components/BioCarousel'), { ssr: false });
import galleryBlurs from '@/public/images/gallery-blurs.json';

export const metadata = {
    title: { absolute: 'Mago Close-Up en Madrid | Magia de Cerca · Ángel Ruiz' },
    description: 'Experto en magia de cerca (Close-Up) y cartomagia de autor en Madrid. Formado con Dani DaOrtiz. Ilusionismo puro a centímetros de tus ojos. ¡Pide tu fecha!',
    keywords: ['mago close up madrid', 'mago de cerca madrid', 'experto en magia en madrid', 'cartomagia madrid', 'ilusionismo de cerca madrid', 'mago close up bodas madrid', 'mago close up empresas madrid'],
    alternates: {
        canonical: 'https://angelruiz.world/mago-close-up-madrid',
    },
    openGraph: {
        title: 'Mago Close-Up en Madrid | Magia de Cerca de Autor · Ángel Ruiz',
        description: 'Experto en magia de cerca (Close-Up) y cartomagia de autor en Madrid. Formado con Dani DaOrtiz. Ilusionismo puro a centímetros de tus ojos. ¡Pide tu fecha!',
        images: [{ url: '/images/foto-bio.webp' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mago Close-Up en Madrid | Magia de Cerca de Autor · Ángel Ruiz',
        description: 'Experto en magia de cerca (Close-Up) y cartomagia de autor en Madrid. Ilusionismo puro a centímetros de tus ojos.',
        images: ['/images/foto-bio.webp']
    }
};

export default function MagoCloseUpMadridPage() {
    const faqs = [
            {
                "@type": "Question",
                "name": "¿Qué es un mago close up o de magia de cerca?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Un mago close-up es un especialista en ilusionismo que actúa a escasos centímetros del público, sin necesidad de escenario. Se basa en cartomagia y numismagia, creando un impacto muy fuerte al suceder la magia en las propias manos del espectador."
                }
            },
            {
                "@type": "Question",
                "name": "¿Para qué eventos en Madrid es ideal la magia de cerca?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "La magia de cerca es ideal para cócteles de bodas, cenas de empresa, eventos corporativos en IFEMA, fiestas privadas y restaurantes. Funciona perfectamente en formato itinerante (magia de grupos)."
                }
            },
            {
                "@type": "Question",
                "name": "¿Cuál es el estilo de cartomagia purista?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "La cartomagia purista utiliza únicamente una baraja de cartas, técnica depurada y psicología, sin artificios ni cajas trucadas. Con más de 10 años de experiencia y formación bajo la escuela de Dani DaOrtiz, ofrezco este estilo directo y asombroso."
                }
            },
            {
                "@type": "Question",
                "name": "¿Se requiere equipo técnico para un show de micromagia?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "En absoluto. Una de las grandes ventajas de la micromagia y el close-up es la ausencia de escenarios y barreras. El ilusionista se desplaza entre los invitados de manera natural, realizando prestidigitación en cualquier entorno, ya sea de pie o en mesas."
                }
            },
            {
                "@type": "Question",
                "name": "¿Qué papel juega la misdirection en la magia de cerca?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "La misdirection o control de atención es vital a distancias cortas. Consiste en guiar la mente del espectador para que perciba únicamente el efecto mágico, ocultando el método o técnica secreta a plena vista, logrando un engaño psicológico impecable."
                }
            },
            {
                "@type": "Question",
                "name": "¿Pueden participar los invitados en los juegos de ilusionismo?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Sí, el close-up es 100% interactivo. A diferencia de un show de escenario, el asombro ocurre en las propias manos de los asistentes. El público baraja, corta, firma cartas y experimenta la magia táctil en primera persona."
                }
            },
            {
                "@type": "Question",
                "name": "¿Cuánto tiempo dura un pase de magia de cerca?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Para eventos corporativos o cócteles, trabajo en formato itinerante realizando pases de 7 a 15 minutos por grupo. La duración total del servicio suele ser de 1.5 a 2 horas, asegurando que todos los invitados experimenten el ilusionismo de alta calidad."
                }
            }
        ];

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
            { "@type": "ListItem", "position": 2, "name": "Mago Close-Up Madrid", "item": "https://angelruiz.world/mago-close-up-madrid" }
        ]
    };

    // faqs directly used in JSX

    const business = {
        "@type": ["EntertainmentBusiness", "ProfessionalService"],
        "@id": "https://angelruiz.world/#organization",
        "name": "Ángel Ruiz Mago e Ilusionista",
        "alternateName": ["Ángel Ruiz | Mago para Bodas y Empresas en Madrid", "Ángel Ruiz | Mago e Ilusionista", "Ángel Ruiz Magia", "Angel Ruiz World"],
        "description": "Mago e ilusionista profesional en Madrid. Especialista en magia de cerca exclusiva para eventos corporativos, bodas de lujo y fiestas privadas.",
        "url": "https://angelruiz.world",
        "logo": "https://angelruiz.world/icon.webp",
        "image": "https://angelruiz.world/images/foto-bio.webp",
        "priceRange": "300€ - 750€",
        "telephone": "+34648055636",
        "hasMap": "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
        "founder": { "@id": "https://angelruiz.world/#person" },
        "slogan": "Magia de cerca de alto impacto para eventos en Madrid",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Zona Noroeste",
            "addressLocality": "Torrelodones",
            "addressRegion": "Comunidad de Madrid",
            "postalCode": "28250",
            "addressCountry": "ES"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 40.5765,
            "longitude": -3.9298
        },
        "areaServed": [
            { "@type": "City", "name": "Madrid" },
            { "@type": "City", "name": "Torrelodones" },
            { "@type": "City", "name": "Las Rozas" },
            { "@type": "City", "name": "Majadahonda" },
            { "@type": "City", "name": "Pozuelo de Alarcón" },
            { "@type": "City", "name": "Aravaca" },
            { "@type": "City", "name": "Boadilla del Monte" },
            { "@type": "City", "name": "Collado Villalba" },
            { "@type": "City", "name": "Galapagar" },
            { "@type": "City", "name": "El Escorial" },
            { "@type": "City", "name": "Alcobendas" },
            { "@type": "City", "name": "Alcorcón" },
            { "@type": "City", "name": "Leganés" },
            { "@type": "City", "name": "Móstoles" },
            { "@type": "City", "name": "Getafe" }
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Espectáculos de magia en Madrid",
            "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mago para bodas en Madrid", "url": "https://angelruiz.world/particulares/bodas" }, "priceSpecification": { "@type": "PriceSpecification", "minPrice": 450, "maxPrice": 650, "priceCurrency": "EUR" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mago para eventos de empresa en Madrid", "url": "https://angelruiz.world/empresas" }, "priceSpecification": { "@type": "PriceSpecification", "minPrice": 500, "maxPrice": 750, "priceCurrency": "EUR" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mago Conferenciante para Empresas en Madrid", "url": "https://angelruiz.world/empresas/mago-conferenciante-madrid" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Magia para team building", "url": "https://angelruiz.world/empresas/mago-team-building-madrid" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mago para ferias y congresos (IFEMA)", "url": "https://angelruiz.world/empresas/mago-ferias-congresos-madrid" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Magia para restaurantes (table hopping)", "url": "https://angelruiz.world/empresas/mago-para-restaurantes-madrid" } },
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mago para comuniones, cumpleaños y fiestas privadas", "url": "https://angelruiz.world/particulares/bodas" }, "priceSpecification": { "@type": "PriceSpecification", "minPrice": 300, "priceCurrency": "EUR" } }
            ]
        },
        "sameAs": [
            "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
            "https://www.instagram.com/angellruuiz",
            "https://www.tiktok.com/@angellruuiz",
            "https://www.youtube.com/@angellruuiz",
            "https://twitter.com/angellruuizz"
        ]
    };

    const person = {
        "@type": "Person",
        "@id": "https://angelruiz.world/#person",
        "name": "Ángel Ruiz",
        "jobTitle": "Mago e ilusionista profesional, Mago Conferenciante y Keynote Speaker Corporativo",
        "description": "Mago e ilusionista profesional en Madrid especializado en magia de cerca (close-up), conferencias motivacionales para empresas (mago conferenciante) y mentalismo. Formado en la escuela de Dani DaOrtiz.",
        "url": "https://angelruiz.world/sobre-mi",
        "image": "https://angelruiz.world/images/foto-bio.webp",
        "telephone": "+34648055636",
        "alumniOf": { "@type": "EducationalOrganization", "name": "Escuela de Magia Dani DaOrtiz", "url": "https://gkaps.com" },
        "worksFor": { "@id": "https://angelruiz.world/#organization" },
        "knowsAbout": ["Mago conferenciante", "Conferencias motivacionales", "Magia de cerca", "Close-up Magic", "Cartomagia", "Mentalismo", "Magia para bodas", "Magia corporativa", "Team building con magia", "Ilusionismo profesional"],
        "homeLocation": { "@type": "Place", "name": "Torrelodones, Madrid, España" },
        "sameAs": [
            "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
            "https://www.instagram.com/angellruuiz",
            "https://www.tiktok.com/@angellruuiz",
            "https://www.youtube.com/@angellruuiz",
            "https://twitter.com/angellruuizz"
        ]
    };

    const service = {
        "@type": "Service",
        "@id": "https://angelruiz.world/mago-close-up-madrid/#service",
        "name": "Magia de Cerca Close-Up en Madrid",
        "provider": { "@id": "https://angelruiz.world/#person" },
        "serviceType": "Close-Up Magic Entertainment",
        "areaServed": "Comunidad de Madrid",
        "description": "Especialización en cartomagia de autor, micromagia y mentalismo a escasos centímetros para bodas y empresas en Madrid.",
        "url": "https://angelruiz.world/mago-close-up-madrid"
    };

    const combinedSchema = {
        "@context": "https://schema.org",
        "@graph": [
            business,
            person,
            service,
            breadcrumbSchema
        ]
    };

    return (
        <>
            <link rel="preload" as="image" href="/images/foto-bio.webp" type="image/webp" fetchPriority="high" />

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedSchema) }} />
            
            <NavFooterClient>
                <MagicCursor />
                <ParticleBackground />

                <main className="relative z-10 pt-32 pb-24 px-6 max-w-7xl mx-auto selection:bg-amber-500/30">
                    <Breadcrumbs />
                    
                    {/* 1. HERO BENTO SECTION */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16 mb-24">
                        <div className="md:col-span-8 bg-zinc-950/40 backdrop-blur-3xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] rounded-[2rem] p-10 md:p-16 flex flex-col justify-between relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            <div>
                                <p className="font-mono text-amber-500/80 text-xs tracking-[0.25em] uppercase mb-6 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                                    Ilusionismo de Proximidad
                                </p>
                                <h1 className="text-5xl md:text-7xl font-[Cinzel] text-white font-bold leading-[1.1] mb-6">
                                    MAGIA DE CERCA <br />EN MADRID
                                </h1>
                            </div>
                            <div className="max-w-md mt-12 md:mt-0">
                                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                                    Ejecución milimétrica a centímetros del espectador, ideal para <strong>bodas y cócteles</strong>. El <strong>Sleight of hand</strong> en su estado más puro, sin escenarios, sin barreras. Ilusionismo táctil para mentes exigentes en Madrid.
                                </p>
                            </div>
                        </div>

                        <div className="md:col-span-4 relative rounded-[2rem] overflow-hidden border border-amber-500/30 shadow-2xl aspect-square md:aspect-auto group bg-slate-900/80">
                            <BioCarousel 
                                aspectRatio="aspect-auto"
                                alt="Ángel Ruiz - Mago Close-Up y magia de cerca en Madrid"
                                interval={2500}
                                priority
                            />
                            <div className="absolute bottom-4 left-4 right-4 z-10 px-4 py-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 flex items-center justify-between shadow-lg">
                                <div>
                                    <p className="text-sm font-bold text-white font-[Cinzel]">Ángel Ruiz</p>
                                    <p className="text-[11px] text-amber-400 font-medium">Magia de Cerca · Madrid</p>
                                </div>
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            </div>
                        </div>
                    </div>

                    {/* 2. BENEFICIOS DEL CLOSE-UP */}
                    <section className="mb-24">
                        <div className="mb-12 md:mb-16">
                            <h2 className="text-4xl md:text-5xl font-[Cinzel] text-white font-bold mb-4">Mago Close-Up Madrid para Bodas y Eventos</h2>
                            <p className="text-slate-400 max-w-2xl leading-relaxed mb-4">
                                La micromagia elimina la cuarta pared en bodas y cócteles. El engaño se construye mediante la interacción psicológica y una prestidigitación impecable, aportando un toque exclusivo a tu celebración.
                            </p>
                            <p className="text-slate-400 max-w-2xl leading-relaxed">
                                Contratar un servicio de <strong>close-up en bodas Madrid</strong> garantiza que durante la recepción o el cóctel no haya momentos vacíos, manteniendo a todos los invitados asombrados y conectados.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { title: 'Rompehielos Social', desc: 'Conecta a los invitados al instante. Genera conversaciones y un ambiente distendido gracias al asombro compartido a centímetros de distancia.' },
                                { title: 'Cero Infraestructura', desc: 'Sin necesidad de iluminación especial, sonido ni escenarios. El mago se integra fluidamente en el evento, ideal para cócteles y recepciones.' },
                                { title: 'Impacto Perduradero', desc: 'Que un milagro ocurra en tus propias manos genera un recuerdo imborrable. El ilusionismo táctil es la experiencia más inmersiva.' }
                            ].map((beneficio, i) => (
                                <div key={i} className="bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] rounded-[2rem] p-8 hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 ease-out">
                                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center mb-6">
                                        <span className="text-amber-400 font-mono text-sm">0{i+1}</span>
                                    </div>
                                    <h3 className="text-white font-[Cinzel] text-xl font-bold mb-3">{beneficio.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{beneficio.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 3. ESCUELA DAORTIZ Y CARTOMAGIA PURISTA */}
                    <section className="mb-24 bg-zinc-900/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            <div className="p-10 md:p-16 flex flex-col justify-center relative z-10">
                                <p className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-4">Cartomagia Purista</p>
                                <h2 className="text-3xl md:text-4xl font-[Cinzel] text-white font-bold mb-6">Filosofía DaOrtiz</h2>
                                <p className="text-slate-400 leading-relaxed mb-6">
                                    Formado bajo la influencia de Dani DaOrtiz, el enfoque no se basa en florituras visuales vacías, sino en la psicología del engaño. Utilizando una única baraja francesa y una técnica depurada, la estructura de cada rutina está diseñada para someter el cerebro del espectador a una cascada de asombro.
                                </p>
                                <p className="text-slate-400 leading-relaxed mb-8">
                                    El uso magistral de la misdirection, el timing y el forzaje psicológico crean la ilusión de libre albedrío. Tú tomas las decisiones, pero el mago ha escrito el final.
                                </p>
                                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                                    Conoce en detalle mi propuesta especializada de <Link href="/mago-cartomagia-madrid" className="text-amber-400 hover:underline font-semibold">cartomagia en Madrid</Link> para bodas y eventos privados.
                                </p>
                                
                                <div className="active:scale-[0.97] transition-transform duration-200 origin-left inline-flex">
                                    <ContactButtonClient label="Reservar Exhibición" />
                                </div>
                            </div>
                            <div className="p-10 md:p-16 border-t md:border-t-0 md:border-l border-white/5 flex flex-col gap-6 justify-center bg-black/20">
                                <h3 className="text-white font-[Cinzel] text-xl font-bold">Arquitectura del Engaño</h3>
                                <ul className="space-y-4">
                                    {[
                                        { title: 'Técnica Invisible', desc: 'Enfiles y empalmes ejecutados en las sombras de la atención.' },
                                        { title: 'Control de Atención', desc: 'Dirección de la mirada para ocultar el método a plena luz.' },
                                        { title: 'Timing Perfecto', desc: 'Coreografía temporal entre la trampa y el momento de relajación.' }
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-4 items-start">
                                            <span className="text-amber-500 font-mono mt-1">{"//"}</span>
                                            <div>
                                                <strong className="text-white text-sm block mb-1">{item.title}</strong>
                                                <span className="text-slate-500 text-sm">{item.desc}</span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* GALERÍA CLOSE-UP: ASOMBRO A CENTÍMETROS */}
                    <section className="mb-24">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                            <div>
                                <span className="text-amber-400 text-xs font-mono uppercase tracking-[0.2em] block mb-2 font-bold">
                                    En las Manos del Espectador
                                </span>
                                <h2 className="text-3xl md:text-5xl font-[Cinzel] text-white font-bold tracking-wide">
                                    Magia de Cerca en Imágenes
                                </h2>
                                <p className="text-slate-400 text-sm md:text-base mt-2 max-w-2xl font-light">
                                    Sin barreras ni escenarios. Pura destreza técnica, psicología y cartas firmadas en cócteles y eventos exclusivos en Madrid.
                                </p>
                            </div>
                            <Link 
                                href="/galeria"
                                className="text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-widest flex items-center gap-2 group self-start md:self-end transition-all"
                            >
                                <span>Ver Galería Completa</span>
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    src: '/images/cartomagia-de-cerca-angel-ruiz.webp',
                                    width: 1280,
                                    height: 1920,
                                    alt: 'Manipulación y control milimétrico de cartas en magia close-up',
                                    title: 'Sleight of Hand',
                                    caption: 'Destreza digital y técnica invisible a escasos centímetros.'
                                },
                                {
                                    src: '/images/ilusionista-cocktail-jardin-madrid.webp',
                                    width: 1920,
                                    height: 1278,
                                    alt: 'Magia de cerca en cóctel en jardín exterior en Madrid',
                                    title: 'Cóctel & Fincas',
                                    caption: 'Interacción itinerante al aire libre rompiendo el hielo.'
                                },
                                {
                                    src: '/images/mago-cartomagia-interactiva-publico-madrid.webp',
                                    width: 1400,
                                    height: 1092,
                                    alt: 'Asistentes participando activamente en sesión de magia de cerca',
                                    title: '100% Interactivo',
                                    caption: 'Los espectadores mezclan, tocan y firman los naipes.'
                                },
                                {
                                    src: '/images/risas-reacciones-magia-restaurante-madrid.webp',
                                    width: 1600,
                                    height: 1465,
                                    alt: 'Reacciones espontáneas de comensales en restaurante de Madrid',
                                    title: 'Reacciones Reales',
                                    caption: 'Risas, asombro y recuerdos que duran toda la vida.'
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/50 bg-slate-900/60 shadow-xl transition-all flex flex-col justify-end">
                                    <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-900">
                                        <Image
                                            src={item.src}
                                            alt={item.alt}
                                            width={item.width}
                                            height={item.height}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            placeholder="blur"
                                            blurDataURL={galleryBlurs[item.src]}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                                        <div className="absolute bottom-0 inset-x-0 p-5 z-10">
                                            <h3 className="text-white font-[Cinzel] font-bold text-base mb-1 group-hover:text-amber-300 transition-colors">
                                                {item.title}
                                            </h3>
                                            <p className="text-slate-300 text-xs font-light leading-relaxed">
                                                {item.caption}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 4. METODOLOGÍA DE TRABAJO */}
                    <section className="mb-24">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-[Cinzel] text-white font-bold mb-4">Protocolo Operativo</h2>
                            <p className="text-slate-400">Cómo se integra la magia de proximidad en tu evento. Puedes <Link href="/contratar-mago-madrid" className="text-amber-500 hover:underline">ver tarifas</Link> en la sección de contratación.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { step: 'FASE 1', title: 'Análisis del Entorno', desc: 'Evaluación del flujo de invitados, tipo de evento y distribución del espacio para determinar la estrategia de intervención.' },
                                { step: 'FASE 2', title: 'Infiltración', desc: 'Integración sutil entre los grupos. Abordajes orgánicos sin interrumpir conversaciones importantes, detectando momentos clave.' },
                                { step: 'FASE 3', title: 'Impacto Directo', desc: 'Ejecución de rutinas de alto calibre a centímetros de los ojos. El grupo se convierte en el centro del escenario.' }
                            ].map((metodo, i) => (
                                <div key={i} className="relative p-8 border border-white/5 rounded-[2rem] bg-zinc-950/50 hover:bg-white/[0.02] transition-colors group">
                                    <div className="text-amber-500/30 font-[Cinzel] text-4xl mb-4 group-hover:text-amber-500/60 transition-colors">
                                        {metodo.step}
                                    </div>
                                    <h3 className="text-white text-lg font-bold mb-3">{metodo.title}</h3>
                                    <p className="text-slate-400 text-sm">{metodo.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 5. TESTIMONIOS / TRUST BLOCKS */}
                    <section className="mb-24 grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-gradient-to-br from-amber-500/10 to-transparent p-10 md:p-12 rounded-[3rem] border border-amber-500/20">
                            <h2 className="text-2xl md:text-3xl font-[Cinzel] text-white font-bold mb-8">El Valor de la Excelencia</h2>
                            <blockquote className="text-lg md:text-xl text-slate-300 leading-relaxed italic mb-8">
                                "La destreza técnica es asombrosa, pero lo verdaderamente espectacular es cómo maneja la atención del grupo. Nos tuvo completamente absortos durante todo el cóctel. Pura psicología aplicada al engaño."
                            </blockquote>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-full"></div>
                                <div>
                                    <p className="text-white font-bold">Director de Eventos</p>
                                    <p className="text-slate-400 text-sm">Agencia Corporativa Madrid</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col justify-center p-8">
                            <div className="grid grid-cols-2 gap-8">
                                <div>
                                    <p className="text-4xl md:text-5xl font-[Cinzel] text-white font-bold mb-2">10+</p>
                                    <p className="text-slate-400 text-sm">Años de perfeccionamiento en la disciplina del close-up.</p>
                                </div>
                                <div>
                                    <p className="text-4xl md:text-5xl font-[Cinzel] text-white font-bold mb-2">+60</p>
                                    <p className="text-slate-400 text-sm">Eventos corporativos y fiestas privadas en Madrid.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 6. EXTENSIVE FAQS (VISUAL) */}
                    <section className="mb-12">
                        <h2 className="text-3xl md:text-4xl font-[Cinzel] text-white font-bold mb-10 text-center">Preguntas Frecuentes</h2>
                        <div className="max-w-3xl mx-auto space-y-4">
                            {faqs.map((faq, index) => (
                                <FAQItem key={index} faq={faq} />
                            ))}
                        </div>
                    </section>

                </main>
            </NavFooterClient>
        </>
    );
}

