"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import NavFooterClient from '@/components/NavFooterClient';
import ContactButtonClient from '@/components/ContactButtonClient';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { replaceReviewCountInText } from '@/lib/googleReviews';

const MagicCursor = dynamic(() => import('@/components/VisualEffects').then(mod => mod.MagicCursor), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/VisualEffects').then(mod => mod.ParticleBackground), { ssr: false });

const MagicalCarousel = ({ locationName, locationImages }) => {
    const images = locationImages && locationImages.length > 0 
        ? locationImages 
        : ["/images/foto-bio.webp", "/images/foto-spring-cartas.webp"];
        
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (images.length <= 1) return;
        const timer = setInterval(() => { 
            setIndex((prev) => (prev + 1) % images.length); 
        }, 4000);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <div className="relative w-full h-full">
            {images.map((imgSrc, i) => (
                <div
                    key={i}
                    className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                        i === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                >
                    <Image
                        src={imgSrc}
                        alt={`Ángel Ruiz | Mago e Ilusionista profesional en ${locationName}`}
                        width={imgSrc === "/images/foto-spring-cartas.webp" ? 756 : 800}
                        height={imgSrc === "/images/foto-spring-cartas.webp" ? 750 : 1200}
                        className="absolute inset-0 w-full h-full object-cover object-[center_10%] rounded-3xl"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority={i === 0}
                    />
                </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none rounded-3xl" />
        </div>
    );
};

export default function LocationPageTemplate({ location, allLocations, reviewsStats }) {
    const reviewCount = reviewsStats?.reviewCount;
    const resolvedDescription = reviewCount ? replaceReviewCountInText(location.description, reviewCount) : location.description;
    const resolvedTextMain1 = reviewCount ? replaceReviewCountInText(location.text_main_1 || "", reviewCount) : (location.text_main_1 || "");
    const resolvedTextMain2 = reviewCount ? replaceReviewCountInText(location.text_main_2 || "", reviewCount) : (location.text_main_2 || "");
    const pageSchema = {
        "@type": ["EntertainmentBusiness", "ProfessionalService"],
        "@id": `https://angelruiz.world/mago-${location.slug}/#localbusiness`,
        "name": `Ángel Ruiz | Mago e Ilusionista en ${location.name}`,
        "image": "https://angelruiz.world/images/foto-bio.webp",
        "url": `https://angelruiz.world/mago-${location.slug}`,
        "telephone": "+34648055636",
        "priceRange": "300€ - 750€",
        "currenciesAccepted": "EUR",
        "parentOrganization": { "@id": "https://angelruiz.world/#organization" },
        "address": {
            "@type": "PostalAddress",
            "streetAddress": location.name,
            "addressLocality": location.name,
            "addressRegion": "Comunidad de Madrid",
            "postalCode": location.zip,
            "addressCountry": "ES"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": location.lat,
            "longitude": location.lng
        },
        "description": resolvedDescription,
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": `Tarifas de Magia en ${location.name}`,
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": `Mago para Bodas en ${location.name}`,
                        "url": "https://angelruiz.world/particulares/bodas"
                    },
                    "priceSpecification": {
                        "@type": "PriceSpecification",
                        "minPrice": 450,
                        "maxPrice": 650,
                        "priceCurrency": "EUR"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": `Mago para Eventos de Empresa en ${location.name}`,
                        "url": "https://angelruiz.world/empresas"
                    },
                    "priceSpecification": {
                        "@type": "PriceSpecification",
                        "minPrice": 500,
                        "maxPrice": 750,
                        "priceCurrency": "EUR"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": `Magia para Fiestas y Celebraciones en ${location.name}`,
                        "url": "https://angelruiz.world/particulares/eventos"
                    },
                    "priceSpecification": {
                        "@type": "PriceSpecification",
                        "minPrice": 300,
                        "priceCurrency": "EUR"
                    }
                }
            ]
        }
    };

    
    const faqs = location.faqs ? location.faqs.map(f => ({
        name: f.question,
        acceptedAnswer: {
            text: f.answer
        }
    })) : [
        { name: `¿Ofreces servicios de mago en ${location.name} a domicilio?`, acceptedAnswer: { text: `Sí, como mago profesional en ${location.name}, me desplazo a domicilios particulares para cumpleaños, cenas privadas y celebraciones familiares en zonas como ${location.neighborhoods}.` } },
        { name: "¿En qué tipo de eventos trabajas?", acceptedAnswer: { text: "Estoy especializado en magia de cerca para bodas, eventos corporativos y celebraciones exclusivas, adaptando mi repertorio a cada tipo de público y espacio." } },
        { name: "¿Con cuánta antelación debo reservar?", acceptedAnswer: { text: `Para eventos en ${location.name} y la zona noroeste, recomiendo reservar con al menos 2-4 semanas de antelación para garantizar disponibilidad en la fecha deseada.` } }
    ];

        const serviceSchema = {
        "@type": "Service",
        "@id": `https://angelruiz.world/mago-${location.slug}/#service`,
        "name": `Mago e Ilusionista en ${location.name}`,
        "serviceType": "Ilusionismo y Magia de Cerca para Eventos",
        "description": `Servicio profesional de magia de cerca y espectáculos de ilusionismo para bodas, empresas y celebraciones privadas en ${location.name}.`,
        "provider": {
            "@type": "Person",
            "@id": "https://angelruiz.world/#person",
            "name": "Ángel Ruiz",
            "url": "https://angelruiz.world"
        },
        "areaServed": {
            "@type": "AdministrativeArea",
            "name": `${location.name}, Comunidad de Madrid`
        },
        "url": `https://angelruiz.world/mago-${location.slug}`
    };

    const isSur = ['alcorcon', 'leganes', 'getafe', 'mostoles'].includes(location.slug);
    const parentName = isSur ? "Mago Madrid" : "Mago Sierra Madrid";
    const parentSlug = isSur ? "mago-madrid" : "mago-sierra-madrid";

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
            { "@type": "ListItem", "position": 2, "name": parentName, "item": `https://angelruiz.world/${parentSlug}` },
            { "@type": "ListItem", "position": 3, "name": location.name, "item": `https://angelruiz.world/mago-${location.slug}` }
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
                        {
                            "@type": ["EntertainmentBusiness", "ProfessionalService"],
                            "@id": "https://angelruiz.world/#organization",
                            "name": "Ángel Ruiz | Mago e Ilusionista",
                            "url": "https://angelruiz.world",
                            "image": "https://angelruiz.world/images/foto-bio.webp",
                            "telephone": "+34648055636",
                            "priceRange": "300€ - 750€",
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": "Zona Noroeste",
                                "addressLocality": "Torrelodones",
                                "addressRegion": "Comunidad de Madrid",
                                "postalCode": "28250",
                                "addressCountry": "ES"
                            }
                        },
                        pageSchema,
                        serviceSchema,
                        {
                            "@type": "BreadcrumbList",
                            "itemListElement": breadcrumbSchema.itemListElement
                        }
                    ]
                }) }} 
            />
            <NavFooterClient>
                <MagicCursor />
                <ParticleBackground />

                <main className="relative z-10 pt-24 pb-16 px-6 max-w-6xl mx-auto">
                    <Breadcrumbs />
                    <section className="mb-16">
                        <div className="max-w-3xl">
                            <p className="text-amber-500 uppercase tracking-widest text-[10px] font-bold mb-2 drop-shadow-md">
                                {location.headline || `Ilusionismo de Proximidad en ${location.name}`}
                            </p>
                            <h1 className="text-4xl md:text-6xl font-[Cinzel] text-white mb-6 border-b border-amber-500/50 pb-2 font-bold leading-tight">
                                {location.h1_custom || location.title}
                            </h1>
                            <p className="text-lg md:text-xl text-slate-300 font-medium italic">
                                Magia de cerca exclusiva para bodas, eventos y empresas.
                            </p>
                        </div>
                    </section>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
                        <div className="space-y-6 text-white text-sm md:text-base leading-relaxed text-justify opacity-90">
                            <h2 className="text-2xl font-[Cinzel] text-amber-500 font-bold mb-4 uppercase tracking-wider">{location.h2_main || "Magia Profesional en tu Ciudad"}</h2>
                            <p dangerouslySetInnerHTML={{ __html: resolvedTextMain1 }} />
                            <p dangerouslySetInnerHTML={{ __html: resolvedTextMain2 }} />
                        </div>
                        <div className="relative h-[300px] md:h-[450px] rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
                            <MagicalCarousel locationName={location.name} locationImages={location.images} />
                        </div>
                    </section>

                    <section className="mb-16 space-y-8">
                        <h2 className="text-3xl font-[Cinzel] text-white text-center mb-10 border-b border-white/10 pb-4">Servicios en {location.name}</h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link href="/particulares/bodas" className="group bg-white/5 p-6 rounded-xl border border-white/10 hover:border-amber-500/30 transition-all hover:bg-white/[0.07]">
                                <h3 className="text-xl font-bold text-amber-400 mb-4 font-[Cinzel] group-hover:text-amber-300 transition-colors">Magia para Bodas</h3>
                                <p className="text-slate-400 text-justify text-xs leading-relaxed mb-4">
                                    Dinamizo el cóctel o el banquete en las fincas más exclusivas de la zona. Como experto en bodas, garantizo un entretenimiento elegante que integra a todos los invitados a través del asombro compartido.
                                </p>
                                <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest flex items-center gap-2">
                                    Ver propuesta bodas <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </span>
                            </Link>

                            <Link href="/empresas" className="group bg-white/5 p-6 rounded-xl border border-white/10 hover:border-amber-500/30 transition-all hover:bg-white/[0.07]">
                                <h3 className="text-xl font-bold text-amber-400 mb-4 font-[Cinzel] group-hover:text-amber-300 transition-colors">Eventos Corporativos</h3>
                                <p className="text-slate-400 text-justify text-xs leading-relaxed mb-4">
                                    Ilusionismo estratégico para empresas en {location.name}. Ideal para cenas de gala, team building y lanzamientos de producto, asociando tu marca con la innovación y el impacto positivo.
                                </p>
                                <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest flex items-center gap-2">
                                    Ver servicios empresa <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </span>
                            </Link>

                            <Link href="/particulares/eventos" className="group bg-white/5 p-6 rounded-xl border border-white/10 hover:border-amber-500/30 transition-all hover:bg-white/[0.07]">
                                <h3 className="text-xl font-bold text-amber-400 mb-4 font-[Cinzel] group-hover:text-amber-300 transition-colors">Celebraciones VIP</h3>
                                <p className="text-slate-400 text-justify text-xs leading-relaxed mb-4">
                                    Lleva la magia de primer nivel directamente a tu casa o local privado en {location.name}. Un show participativo y personalizado que dejará a tus amigos y familiares sin palabras.
                                </p>
                                <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest flex items-center gap-2">
                                    Ver eventos privados <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </span>
                            </Link>
                        </div>
                    </section>

                    {/* Topic Clusters & Cross-Linking: Guías y Consejos Clave */}
                    <section className="mb-16 p-7 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-2">
                            <div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4a853] block mb-1">Recursos y Consejos de Experto</span>
                                <h2 className="text-2xl font-[Cinzel] text-white font-bold">Guías para Organizar tu Evento en {location.name}</h2>
                            </div>
                            <Link href="/blog" className="text-xs text-amber-400 hover:text-amber-300 font-semibold underline whitespace-nowrap">
                                Ver todos los artículos del blog →
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Link href="/blog/timing-animacion-boda-madrid-coctel-banquete" className="p-4 rounded-xl bg-white/[0.04] border border-white/5 hover:border-amber-400/40 hover:bg-white/[0.07] transition-all group">
                                <span className="text-base mb-2 block">💍</span>
                                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors mb-1.5 leading-snug">
                                    El Timing Perfecto en Bodas: Cóctel sin Tiempos Muertos
                                </h3>
                                <p className="text-[11px] text-slate-400 leading-relaxed">
                                    Cómo coordinar fotos de novios, cóctel y banquete para evitar vacíos y mantener la energía.
                                </p>
                            </Link>
                            <Link href="/empresas/mago-cenas-empresa-madrid" className="p-4 rounded-xl bg-white/[0.04] border border-white/5 hover:border-amber-400/40 hover:bg-white/[0.07] transition-all group">
                                <span className="text-base mb-2 block">🏢</span>
                                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors mb-1.5 leading-snug">
                                    Mago para Cenas de Empresa y Eventos en Madrid
                                </h3>
                                <p className="text-[11px] text-slate-400 leading-relaxed">
                                    Cócteles corporativos, magia mesa a mesa y espectáculo de sobremesa sin agencias.
                                </p>
                            </Link>
                            <Link href="/contratar-mago-madrid" className="p-4 rounded-xl bg-white/[0.04] border border-white/5 hover:border-amber-400/40 hover:bg-white/[0.07] transition-all group">
                                <span className="text-base mb-2 block">⚡</span>
                                <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors mb-1.5 leading-snug">
                                    Tarifas y Precios Oficiales 2026 sin Comisiones
                                </h3>
                                <p className="text-[11px] text-slate-400 leading-relaxed">
                                    Guía de precios directos sin agencias intermediarias: presupuestos desde 300€ en menos de 1h.
                                </p>
                            </Link>
                        </div>
                    </section>

                    <section className="bg-slate-900/40 p-8 rounded-2xl border border-white/5 mb-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-4">
                                <h2 className="text-2xl font-[Cinzel] text-white font-bold">Otras Zonas de Actuación</h2>
                                <p className="text-slate-400 text-justify text-sm leading-relaxed">
                                    Además de {location.name}, Ángel Ruiz ofrece cobertura total en la Comunidad de Madrid, incluyendo:
                                </p>
                                <div className="flex flex-wrap gap-2 text-xs">
                                    {allLocations.filter(l => l.slug !== location.slug).map(l => (
                                        <Link key={l.slug} href={`/mago-${l.slug}`} className="text-amber-500 hover:text-white transition-colors">
                                            {l.name}
                                        </Link>
                                    ))}
                                    <Link href="/mago-torrelodones" className="text-amber-500 hover:text-white transition-colors">
                                        Torrelodones
                                    </Link>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <h2 className="text-2xl font-[Cinzel] text-white font-bold">Cobertura en Madrid Capital</h2>
                                <p className="text-slate-400 text-justify text-sm leading-relaxed">
                                    Aunque {location.name} es una de mis zonas de actuación habituales, mi mercado abarca toda la comunidad. Descubre por qué soy el <Link href="/mago-madrid" className="text-amber-400 font-bold hover:underline">mago de referencia en Madrid</Link>. Si estás organizando un congreso en el centro o IFEMA, descubre mis servicios como <Link href="/empresas" className="text-amber-400 font-bold hover:underline">mago para empresas en Madrid</Link>. Si planeas dar el &apos;sí quiero&apos; en una finca exclusiva, explora mi propuesta como <Link href="/particulares/bodas" className="text-amber-400 font-bold hover:underline">mago para bodas en Madrid</Link>.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section className="border-t border-white/5 pt-16 mb-16">
                        <h2 className="text-2xl font-[Cinzel] text-white mb-12 text-center uppercase tracking-widest">Preguntas Frecuentes ({location.name})</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {faqs.map((faq, index) => (
                                <div key={index} className="bg-white/5 p-6 rounded-xl border border-white/10">
                                    <h3 className="text-amber-400 font-bold mb-3 text-sm">{faq.name}</h3>
                                    <p className="text-slate-400 text-xs leading-relaxed text-justify">{faq.acceptedAnswer.text}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="text-center py-16 bg-slate-900/30 rounded-[3rem] border border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
                        <div className="relative z-10 max-w-2xl mx-auto px-6">
                            <h2 className="text-3xl md:text-5xl font-[Cinzel] text-white mb-6 font-bold">¿Organizas algo en {location.name}?</h2>
                            <p className="text-base text-slate-300 mb-8 leading-relaxed">
                                No dejes el asombro al azar. Contacta conmigo para diseñar una experiencia mágica única en tu localidad.
                            </p>
                            <div className="flex justify-center">
                                <ContactButtonClient label="Contratar Mago" />
                            </div>
                        </div>
                    </section>
                </main>
            </NavFooterClient>
        </>
    );
}

