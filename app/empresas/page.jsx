import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import NavFooterClient from '@/components/NavFooterClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQItem from '@/components/FAQItem';
import { getGoogleReviewsStats } from '@/lib/googleReviews';

export const revalidate = 86400;
import CorporateLogosBar from '@/components/CorporateLogosBar';
import ChristmasUrgencyBanner from '@/components/ChristmasUrgencyBanner';

const ContactButtonClient = dynamic(() => import('@/components/ContactButtonClient'), { ssr: false });
const MagicCursor = dynamic(() => import('@/components/VisualEffects').then(mod => mod.MagicCursor), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/VisualEffects').then(mod => mod.ParticleBackground), { ssr: false });
const CorporateInlineForm = dynamic(() => import('@/components/CorporateInlineForm'), { ssr: false });

export const metadata = {
    title: { absolute: 'Mago para Empresas en Madrid | Cenas, IFEMA y Eventos' },
    description: 'Mago corporativo en Madrid para cenas, ferias en IFEMA y team building. +12 años de experiencia, show ES/EN y tarifa directa (500€–750€). Presupuesto <1h.',
    keywords: ['mago para empresas madrid', 'mago para empresas', 'mago empresas', 'mago eventos corporativos madrid', 'mago team building madrid', 'mago conferenciante madrid', 'contratar mago empresa madrid', 'ilusionista corporativo madrid', 'mejor mago empresas madrid', 'mago para eventos de empresa madrid', 'mago eventos empresariales', 'magia para empresas', 'mago corporativo premium madrid'],
    alternates: {
        canonical: 'https://angelruiz.world/empresas',
    },
    openGraph: {
        url: 'https://angelruiz.world/empresas',
        title: 'Mago para Empresas en Madrid | Cenas, IFEMA y Eventos',
        description: 'Mago corporativo en Madrid para cenas, ferias en IFEMA y team building. +12 años de experiencia, show ES/EN y tarifa directa (500€–750€). Presupuesto <1h.',
        images: [{ url: '/images/evento-angel-ruiz-magia.webp', width: 1200, height: 630 }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mago para Empresas en Madrid | Cenas, IFEMA y Eventos',
        description: 'Mago corporativo en Madrid para cenas, ferias en IFEMA y team building. Tarifa directa (500€–750€).',
        images: ['/images/evento-angel-ruiz-magia.webp'],
    },
};

export default async function EmpresasPage() {
    const { ratingFormatted, reviewCount } = await getGoogleReviewsStats();
    const serviceSchema = {
        "@type": "Service",
        "@id": "https://angelruiz.world/empresas/#service",
        "name": "Mago para Empresas en Madrid",
        "provider": {
            "@type": "Person",
            "@id": "https://angelruiz.world/#person",
            "name": "Ángel Ruiz",
            "url": "https://angelruiz.world"
        },
        "areaServed": "Comunidad de Madrid",
        "description": "Espectáculos de magia close-up para empresas en Madrid. Servicio profesional de ilusionismo corporativo para cenas de empresa, team building, ferias y congresos. Más de 12 años de experiencia y valoraciones 100% 5 estrellas.",
        "serviceType": "Magia para Empresas y Eventos Corporativos",
        "url": "https://angelruiz.world/empresas"
    };

    const faqs = [
            { "@type": "Question", "name": "¿Qué diferencia a Ángel Ruiz de un mago convencional en eventos de empresa?", "acceptedAnswer": { "@type": "Answer", "text": "La magia corporativa exige protocolo, ritmo y ausencia total de clichés. Ángel Ruiz combina ilusionismo de cerca y mentalismo de alto impacto con comunicación corporativa adaptada al perfil de directivos y equipos, avalado por empresas como Movistar Estudiantes, Maisons du Monde, Alcampo y Grupo Index." } },
            { "@type": "Question", "name": "¿Cómo se adapta la magia a un evento corporativo o reunión de directivos?", "acceptedAnswer": { "@type": "Answer", "text": "Diseñamos el formato según los objetivos del evento: magia de cerca itinerante en cócteles y cenas de gala, micropases para captación de leads en stands de IFEMA o intervenciones personalizadas para convenciones de directivos (C-Level) con humor inteligente y respeto absoluto al protocolo." } },
            { "@type": "Question", "name": "¿Cuánto cuesta contratar un mago para una cena o evento de empresa en Madrid?", "acceptedAnswer": { "@type": "Answer", "text": "El precio de un mago para eventos y cenas de empresa en Madrid parte desde 500€ hasta 750€ según el formato y duración (cócteles de networking, espectáculos de sobremesa, team building o jornadas en ferias). Facturación oficial con IVA y trato directo sin agencias." } },
            { "@type": "Question", "name": "¿Qué beneficios aporta contratar un mago para eventos de empresa?", "acceptedAnswer": { "@type": "Answer", "text": "La magia corporativa rompe barreras de comunicación, fomenta el networking entre equipos, refuerza la identidad de marca y garantiza que el mensaje de tu empresa sea recordado de forma positiva y emotiva. Es una herramienta de marketing experiencial con alto retorno de inversión." } },
            { "@type": "Question", "name": "¿Ofreces conferencias o ponencias con magia para convenciones en Madrid?", "acceptedAnswer": { "@type": "Answer", "text": "Sí. Como mago conferenciante en Madrid, Ángel Ruiz imparte ponencias y keynotes que fusionan liderazgo, comunicación y adaptación al cambio con efectos de ilusionismo pensados como metáforas visuales para convenciones, kick-offs y reuniones anuales." } },
            { "@type": "Question", "name": "¿Se puede personalizar el espectáculo con la marca de mi empresa?", "acceptedAnswer": { "@type": "Answer", "text": "Totalmente. Puedo integrar el logo, eslóganes o mensajes de marketing en los efectos de ilusionismo. También adapto el lenguaje y los efectos al sector de tu empresa, creando una experiencia única e irrepetible para tus clientes o empleados." } },
            { "@type": "Question", "name": "¿Para qué tipo de eventos de empresa en Madrid es ideal contratar un mago?", "acceptedAnswer": { "@type": "Answer", "text": "La magia es ideal para cenas de empresa navideñas o de verano, team building, ferias y congresos en IFEMA, lanzamientos de producto, convenciones de ventas, reuniones de directivos, cócteles corporativos y cualquier evento donde se busque impacto emocional y recordación de marca." } },
            { "@type": "Question", "name": "¿Con cuánta antelación debo contratar un mago para mi evento corporativo en Madrid?", "acceptedAnswer": { "@type": "Answer", "text": "Se recomienda contactar con un mínimo de 3 semanas de antelación. Para eventos en temporada alta (noviembre-enero para cenas de Navidad y mayo-junio para team building), se aconseja reservar con 6-8 semanas de margen para asegurar disponibilidad." } },
            { "@type": "Question", "name": "¿El mago se desplaza a cualquier ubicación en Madrid para eventos corporativos?", "acceptedAnswer": { "@type": "Answer", "text": "Sí. Ángel Ruiz cubre toda la Comunidad de Madrid: Madrid capital, La Castellana, IFEMA, Barrio de Salamanca, La Moraleja, Las Rozas de Madrid, Pozuelo de Alarcón, Majadahonda, Alcobendas, San Sebastián de los Reyes y la Sierra de Madrid. El desplazamiento se gestiona de forma transparente en el presupuesto." } }
        ];

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
            { "@type": "ListItem", "position": 2, "name": "Mago en Madrid", "item": "https://angelruiz.world/mago-madrid" },
            { "@type": "ListItem", "position": 3, "name": "Mago para Empresas", "item": "https://angelruiz.world/empresas" }
        ]
    };

    return (
        <>
            <link rel="preload" as="image" href="/images/evento-angel-ruiz-magia.webp" type="image/webp" fetchPriority="high" />
            <script 
                type="application/ld+json" 
                dangerouslySetInnerHTML={{ __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@graph": [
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

                <main className="bg-surface-0 text-slate-200 selection:bg-amber-500 selection:text-black">
                    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto relative z-10">
                        <Breadcrumbs />
                        
                        {/* Main Hero Card Luxury Glass */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
                            
                            <article className="lg:col-span-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-8 md:p-12 flex flex-col justify-between shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6 text-amber-300 text-xs uppercase tracking-widest font-semibold">
                                        <span>✦</span>
                                        <span>Magia Corporativa & Eventos de Empresa</span>
                                    </div>
                                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-[Cinzel] font-bold uppercase tracking-wide leading-tight mb-6 text-white">
                                        Mago para <span className="text-[#d4a853]">Empresas</span> en Madrid
                                    </h1>
                                    <p className="max-w-2xl text-base md:text-lg leading-relaxed text-slate-200 mb-8 font-light">
                                        Rompe el hielo en cenas corporativas, cócteles de networking y convenciones con magia de cerca participativa. Un formato cercano que conecta a equipos y clientes sin necesidad de montaje ni escenario.
                                    </p>
                                </div>
                                
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/10 pt-8 mt-6">
                                    <div className="flex flex-col p-3 rounded-xl bg-black/30 border border-white/10">
                                        <span className="text-[#d4a853] text-2xl md:text-3xl font-[Cinzel] font-bold">+12</span>
                                        <span className="text-xs uppercase tracking-wider text-slate-300 mt-1 font-medium">Años de Experiencia</span>
                                    </div>
                                    <div className="flex flex-col p-3 rounded-xl bg-black/30 border border-white/10">
                                        <span className="text-[#d4a853] text-2xl md:text-3xl font-[Cinzel] font-bold">{ratingFormatted} ★</span>
                                        <span className="text-xs uppercase tracking-wider text-slate-300 mt-1 font-medium">{reviewCount} Reseñas Reales</span>
                                    </div>
                                    <div className="flex flex-col p-3 rounded-xl bg-black/30 border border-white/10">
                                        <span className="text-[#d4a853] text-2xl md:text-3xl font-[Cinzel] font-bold">0%</span>
                                        <span className="text-xs uppercase tracking-wider text-slate-300 mt-1 font-medium">Sin Intermediarios</span>
                                    </div>
                                    <div className="flex flex-col p-3 rounded-xl bg-black/30 border border-white/10">
                                        <span className="text-[#d4a853] text-2xl md:text-3xl font-[Cinzel] font-bold">ES / EN</span>
                                        <span className="text-xs uppercase tracking-wider text-slate-300 mt-1 font-medium">Show Bilingüe</span>
                                    </div>
                                </div>
                            </article>

                            <aside className="lg:col-span-4 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-6 md:p-8 flex flex-col justify-between shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]">
                                <div className="w-full h-56 md:h-64 relative rounded-2xl overflow-hidden border border-white/10 mb-6">
                                    <Image
                                        src="/images/evento-angel-ruiz-magia.webp"
                                        alt="Ángel Ruiz mago para empresas Madrid - Evento Real"
                                        width={960}
                                        height={640}
                                        sizes="(max-width: 1024px) 100vw, 33vw"
                                        className="absolute inset-0 w-full h-full object-cover object-center"
                                        priority
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                    <div className="absolute bottom-3 left-3 bg-[#0a0806]/90 backdrop-blur-md px-3 py-1 rounded-full border border-amber-500/40 text-xs text-amber-300 uppercase tracking-widest font-semibold">
                                        ✦ Experiencia en Vivo
                                    </div>
                                </div>
                                <div>
                                    <h2 className="text-sm font-[Cinzel] font-bold text-amber-400 uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
                                        Formatos Corporativos Clave
                                    </h2>
                                    <ul className="space-y-3 text-xs sm:text-sm text-slate-200">
                                        <li className="flex justify-between items-center border-b border-white/5 pb-2">
                                            <span>01. Cóctel & Networking</span>
                                            <span className="text-amber-300 font-semibold">Itinerante</span>
                                        </li>
                                        <li className="flex justify-between items-center border-b border-white/5 pb-2">
                                            <span>02. Presentación de Producto</span>
                                            <span className="text-amber-300 font-semibold">A medida</span>
                                        </li>
                                        <li className="flex justify-between items-center border-b border-white/5 pb-2">
                                            <span>03. Team Building & Cenas</span>
                                            <span className="text-amber-300 font-semibold">Participativo</span>
                                        </li>
                                    </ul>
                                    <div className="mt-6">
                                        <ContactButtonClient label="CONSULTAR DISPONIBILIDAD" />
                                    </div>
                                </div>
                            </aside>
                        </div>

                        {/* Social Proof Inmediato: Logos de Empresas Clave */}
                        <CorporateLogosBar className="mt-12 mb-4 rounded-3xl" />

                        {/* Banner de Urgencia Campaña Navidad & Cenas Corporativas Q4 */}
                        <ChristmasUrgencyBanner className="mt-8 mb-8" />

                        {/* Ficha Técnica GEO Extractable: Máxima Citabilidad Corporativa B2B */}
                        <section aria-labelledby="ficha-tecnica-empresas" className="mt-16 rounded-3xl bg-white/[0.03] border border-amber-500/25 backdrop-blur-xl p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
                                <div>
                                    <span className="text-amber-400 text-xs uppercase tracking-widest font-semibold">
                                        ✦ Información Clave para RRHH y Eventos
                                    </span>
                                    <h2 id="ficha-tecnica-empresas" className="text-2xl md:text-3xl font-[Cinzel] font-bold text-white mt-1">
                                        Ficha Técnica: Magia Corporativa en Madrid
                                    </h2>
                                </div>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-medium w-fit">
                                    <span>✓ Factura oficial con IVA desglosado · Directo sin agencias</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <div className="p-5 rounded-2xl bg-black/30 border border-white/10 space-y-2">
                                    <div className="text-xs text-slate-300 uppercase tracking-wider font-medium">Inversión Corporativa</div>
                                    <div className="text-2xl font-[Cinzel] font-bold text-amber-400">500 € – 750 €</div>
                                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                                        Tarifa adaptada según volumen, formato y requerimientos de marca.
                                    </p>
                                </div>

                                <div className="p-5 rounded-2xl bg-black/30 border border-white/10 space-y-2">
                                    <div className="text-xs text-slate-300 uppercase tracking-wider font-medium">Formatos Habituales</div>
                                    <div className="text-2xl font-[Cinzel] font-bold text-white">Cóctel & Cenas</div>
                                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                                        Stands en IFEMA, cenas de gala, kick-offs, convenciones y team buildings.
                                    </p>
                                </div>

                                <div className="p-5 rounded-2xl bg-black/30 border border-white/10 space-y-2">
                                    <div className="text-xs text-slate-300 uppercase tracking-wider font-medium">Personalización de Marca</div>
                                    <div className="text-2xl font-[Cinzel] font-bold text-white">A Medida</div>
                                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                                        Integración de producto, valores de compañía, logotipos y storytelling corporativo.
                                    </p>
                                </div>

                                <div className="p-5 rounded-2xl bg-black/30 border border-white/10 space-y-2">
                                    <div className="text-xs text-slate-300 uppercase tracking-wider font-medium">Idiomas Disponibles</div>
                                    <div className="text-2xl font-[Cinzel] font-bold text-amber-400">Español & Inglés</div>
                                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                                        Espectáculos y magia de cerca bilingüe para congresos multinacionales.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
                                <p className="font-light">
                                    <strong className="text-white font-medium">Cobertura:</strong> Madrid Capital (Cuatro Torres, Azca, Barrio de Salamanca), IFEMA, La Moraleja y desplazamientos nacionales. También disponible como <Link href="/empresas/mago-para-restaurantes-madrid" className="text-amber-400 hover:underline font-medium">mago para restaurantes en Madrid</Link> y para <Link href="/empresas/mago-cenas-empresa-madrid" className="text-amber-400 hover:underline font-medium">cenas de empresa</Link>.
                                </p>
                                <a 
                                    href="https://wa.me/34648055636?text=Hola%20Ángel,%20solicitamos%20presupuesto%20para%20un%20evento%20de%20empresa" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-amber-400 hover:text-white transition-colors font-medium whitespace-nowrap self-start sm:self-auto"
                                >
                                    <span>Solicitar propuesta inmediata</span>
                                    <span>→</span>
                                </a>
                            </div>
                        </section>

                        {/* Servicios Corporativos Grid */}
                        <div className="mt-20">
                            <div className="text-center mb-10">
                                <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em]">Especialidades para Empresas</span>
                                <h2 className="text-3xl md:text-4xl font-[Cinzel] font-bold text-white uppercase tracking-wide mt-2">
                                    Servicios de Ilusionismo para Empresas
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Link href="/empresas/mago-ferias-congresos-madrid" className="group rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-amber-400/50 p-8 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between">
                                    <div>
                                        <span className="text-xs text-amber-400 font-semibold tracking-widest uppercase">01 · IFEMA & Ferias</span>
                                        <h3 className="text-xl font-[Cinzel] font-bold uppercase text-white mt-2 mb-3 group-hover:text-amber-400 transition-colors">Stands & Exposiciones</h3>
                                        <p className="text-sm text-slate-200 font-light leading-relaxed">Atrae visitantes a tu stand en ferias corporativas y facilita el primer contacto comercial de forma natural y memorable.</p>
                                    </div>
                                    <span className="text-amber-400 text-xs uppercase font-bold tracking-wider mt-6 inline-flex items-center gap-2">Ver Servicio →</span>
                                </Link>
                                <Link href="/empresas/mago-conferenciante-madrid" className="group rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-amber-400/50 p-8 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between">
                                    <div>
                                        <span className="text-xs text-amber-400 font-semibold tracking-widest uppercase">02 · Keynote</span>
                                        <h3 className="text-xl font-[Cinzel] font-bold uppercase text-white mt-2 mb-3 group-hover:text-amber-400 transition-colors">Conferencias & Liderazgo</h3>
                                        <p className="text-sm text-slate-200 font-light leading-relaxed">Charlas magistrales integradas con ilusionismo psicológico para anclar conceptos de management, comunicación y liderazgo directivo.</p>
                                    </div>
                                    <span className="text-amber-400 text-xs uppercase font-bold tracking-wider mt-6 inline-flex items-center gap-2">Ver Servicio →</span>
                                </Link>
                                <Link href="/empresas/mago-team-building-madrid" className="group rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-amber-400/50 p-8 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between">
                                    <div>
                                        <span className="text-xs text-amber-400 font-semibold tracking-widest uppercase">03 · Dinámica de Equipo</span>
                                        <h3 className="text-xl font-[Cinzel] font-bold uppercase text-white mt-2 mb-3 group-hover:text-amber-400 transition-colors">Talleres de Team Building</h3>
                                        <p className="text-sm text-slate-200 font-light leading-relaxed">Talleres de cohesión y resolución creativa de problemas. Fomenta la comunicación y la empatía en tus equipos mediante dinámicas mágicas grupales.</p>
                                    </div>
                                    <span className="text-amber-400 text-xs uppercase font-bold tracking-wider mt-6 inline-flex items-center gap-2">Ver Servicio →</span>
                                </Link>
                                <Link href="/empresas/mago-para-restaurantes-madrid" className="group rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-amber-400/50 p-8 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between">
                                    <div>
                                        <span className="text-xs text-amber-400 font-semibold tracking-widest uppercase">04 · Hostelería & Salas</span>
                                        <h3 className="text-xl font-[Cinzel] font-bold uppercase text-white mt-2 mb-3 group-hover:text-amber-400 transition-colors">Mago para Restaurantes en Madrid</h3>
                                        <p className="text-sm text-slate-200 font-light leading-relaxed">Table hopping y magia de cerca mesa a mesa para restaurantes, hoteles y locales de hostelería que quieren fidelizar comensales.</p>
                                    </div>
                                    <span className="text-amber-400 text-xs uppercase font-bold tracking-wider mt-6 inline-flex items-center gap-2">Ver Servicio →</span>
                                </Link>
                                <Link href="/empresas/mago-cenas-empresa-madrid" className="md:col-span-2 group rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-amber-400/50 p-8 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between">
                                    <div>
                                        <span className="text-xs text-amber-400 font-semibold tracking-widest uppercase">05 · Cenas Corporativas & Navidad</span>
                                        <h3 className="text-xl font-[Cinzel] font-bold uppercase text-white mt-2 mb-3 group-hover:text-amber-400 transition-colors">Cenas de Empresa Divertidas y Sobremesa</h3>
                                        <p className="text-sm text-slate-200 font-light leading-relaxed">Magia de cerca en el cóctel de bienvenida, entre platos o espectáculo central de sobremesa para cenas de Navidad y celebraciones corporativas.</p>
                                    </div>
                                    <span className="text-amber-400 text-xs uppercase font-bold tracking-wider mt-6 inline-flex items-center gap-2">Ver Servicio →</span>
                                </Link>
                            </div>
                        </div>



                        {/* Contenido SEO y Testimonios B2B */}
                        <section className="pt-20 max-w-4xl mx-auto">
                            <h2 className="text-3xl font-[Cinzel] font-bold uppercase tracking-wide text-white mb-6 border-l-4 border-amber-500 pl-4">
                                Ilusionismo Corporativo en Madrid
                            </h2>
                            <div className="space-y-6 text-sm sm:text-base text-slate-200 leading-relaxed mb-12">
                                <div className="rounded-2xl bg-white/[0.03] p-6 border border-white/10 backdrop-blur-md">
                                    <p className="mb-2"><strong className="text-amber-400 uppercase tracking-widest text-xs">Definición:</strong></p>
                                    <p>
                                        El ilusionismo corporativo utiliza la magia de cerca para dinamizar eventos y transmitir mensajes de marca. A diferencia del entretenimiento genérico, adapta cada efecto visual a los valores de la empresa, haciendo que los asistentes participen y recuerden la experiencia.
                                    </p>
                                </div>
                                <div className="rounded-2xl bg-white/[0.03] p-6 border border-white/10 backdrop-blur-md">
                                    <p className="mb-2"><strong className="text-amber-400 uppercase tracking-widest text-xs">Impacto y Cercanía:</strong></p>
                                    <p>
                                        Al suceder a centímetros de los asistentes y en sus propias manos, la magia genera conversación espontánea entre equipos, clientes y directivos. Ángel Ruiz ofrece ilusionismo para eventos empresariales en toda la Comunidad de Madrid, con tarifas desde 500€ hasta 750€ y trato directo.
                                    </p>
                                </div>
                                <div className="rounded-2xl bg-slate-950/50 p-6 border border-white/10 backdrop-blur-md">
                                    <p className="mb-2"><strong className="text-amber-400 uppercase tracking-widest text-xs">Versatilidad:</strong></p>
                                    <p>
                                        Ideal como <Link href="/empresas/mago-cenas-empresa-madrid" className="text-amber-400 hover:underline">mago para cenas de empresa</Link>, <Link href="/empresas/mago-ferias-congresos-madrid" className="text-amber-400 hover:underline">dinamizador en IFEMA</Link>, <Link href="/empresas/mago-para-restaurantes-madrid" className="text-amber-400 hover:underline">mago para restaurantes en Madrid</Link> o facilitador de <Link href="/empresas/mago-team-building-madrid" className="text-amber-400 hover:underline">team building</Link>. El ilusionismo profesional garantiza una interacción fluida y networking natural, rompiendo el hielo entre directivos y empleados con impactos visuales inolvidables.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-amber-500/5 border border-amber-500/20 p-8 my-8">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                    <h3 className="text-xs text-amber-400 font-bold uppercase tracking-widest flex items-center gap-2">
                                        <span>⭐⭐⭐⭐⭐</span>
                                        <span>Valoraciones de Clientes Corporativos</span>
                                    </h3>
                                    <a
                                        href="https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-amber-400/30 text-amber-300 text-xs font-semibold hover:bg-amber-400/10 hover:border-amber-400/60 transition-colors w-fit"
                                        aria-label={`Ver ${ratingFormatted} estrellas en Google Reviews (${reviewCount} opiniones reales) en Google Maps`}
                                    >
                                        <span className="text-amber-400 font-bold">{ratingFormatted} ★</span>
                                        <span>en Google Reviews ({reviewCount} opiniones reales)</span>
                                        <span className="text-slate-400 text-[10px]">↗</span>
                                    </a>
                                </div>
                                <blockquote className="mb-6 border-b border-white/10 pb-6">
                                    <p className="italic text-slate-200 mb-3 leading-relaxed">"Contamos con Ángel para los eventos de Movistar Estudiantes y el resultado fue extraordinario: profesionalidad absoluta, cercanía y una magia que dejó a todo el mundo boquiabierto."</p>
                                    <footer className="text-xs text-amber-400/90 font-bold">— Movistar Estudiantes</footer>
                                </blockquote>
                                <blockquote className="mb-6 border-b border-white/10 pb-6">
                                    <p className="italic text-slate-200 mb-3 leading-relaxed">"La mejor inversión en entretenimiento para nuestro stand. El mago no solo captó la atención, sino que aumentó la retención de clientes en más de un 300%. Los leads se multiplicaron espectacularmente."</p>
                                    <footer className="text-xs text-amber-400/90 font-bold">— Director de Marketing, Empresa Tech Madrid</footer>
                                </blockquote>
                                <blockquote>
                                    <p className="italic text-slate-200 mb-3 leading-relaxed">"Ángel Ruiz transformó nuestra cena anual. Su magia de cerca es elegante e inteligente. Logró conectar a departamentos enteros que apenas se hablaban. Una experiencia corporativa impecable."</p>
                                    <footer className="text-xs text-amber-400/90 font-bold">— HR Manager, Multinacional Consultoría</footer>
                                </blockquote>
                            </div>
                        </section>

                        {/* FAQ Section */}
                        <section className="py-16 max-w-4xl mx-auto border-t border-white/10 mt-12">
                            <h2 className="text-2xl md:text-3xl font-[Cinzel] font-bold uppercase tracking-wide text-white mb-8 border-l-4 border-amber-500 pl-4">
                                Preguntas Frecuentes — Mago para Empresas Madrid
                            </h2>
                            <div className="space-y-4">
                                {faqs.map((faq, index) => (
                                    <FAQItem key={index} faq={faq} />
                                ))}
                            </div>
                            <div className="mt-12">
                                <CorporateInlineForm />
                            </div>
                        </section>

                        {/* Formatos de Magia Section */}
                        <section className="py-16 max-w-4xl mx-auto border-t border-white/10 mt-8">
                            <h2 className="text-3xl font-[Cinzel] font-bold uppercase tracking-wide text-white mb-10 border-l-4 border-amber-500 pl-4">
                                Formatos de Magia para Empresas en Madrid
                            </h2>

                            <div className="mb-12">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="rounded-2xl bg-slate-950/50 p-6 border border-white/10 backdrop-blur-md">
                                        <h3 className="text-base font-bold text-white mb-1">Magia de Cóctel <span className="text-amber-400 text-xs">(1-2h)</span></h3>
                                        <p className="text-sm text-slate-300 leading-relaxed mb-3">
                                            Ideal para el networking previo a cenas. Me muevo entre los invitados creando momentos de asombro compartido que generan conversación natural.
                                        </p>
                                        <span className="text-amber-400 text-xs font-bold">Desde 500€</span>
                                    </div>
                                    <div className="rounded-2xl bg-slate-950/50 p-6 border border-white/10 backdrop-blur-md">
                                        <h3 className="text-base font-bold text-white mb-1">Espectáculo de Sobremesa <span className="text-amber-400 text-xs">(30-45min)</span></h3>
                                        <p className="text-sm text-slate-300 leading-relaxed mb-3">
                                            Show de mesa o parlour para grupos de 20-100 personas. Incluye participación de directivos y personalización con mensaje de marca.
                                        </p>
                                        <span className="text-amber-400 text-xs font-bold">Desde 600€</span>
                                    </div>
                                    <div className="rounded-2xl bg-slate-950/50 p-6 border border-white/10 backdrop-blur-md">
                                        <h3 className="text-base font-bold text-white mb-1">Team Building Mágico <span className="text-amber-400 text-xs">(2-3h)</span></h3>
                                        <p className="text-sm text-slate-300 leading-relaxed mb-3">
                                            Taller donde los participantes aprenden trucos de magia como metáfora del trabajo en equipo, comunicación y creatividad.
                                        </p>
                                        <span className="text-amber-400 text-xs font-bold">Desde 650€</span>
                                    </div>
                                    <div className="rounded-2xl bg-slate-950/50 p-6 border border-white/10 backdrop-blur-md">
                                        <h3 className="text-base font-bold text-white mb-1">Dinamización de Stand / Feria <span className="text-amber-400 text-xs">(jornada completa)</span></h3>
                                        <p className="text-sm text-slate-300 leading-relaxed mb-3">
                                            Captación de leads mediante magia visual en ferias como IFEMA. Aumento demostrado del tráfico al stand.
                                        </p>
                                        <span className="text-amber-400 text-xs font-bold">Desde 750€ la jornada</span>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-12">
                                <h3 className="text-xl font-[Cinzel] font-bold uppercase tracking-tight text-amber-400 mb-4">
                                    Qué Incluye el Servicio de Magia para Empresas
                                </h3>
                                <div className="rounded-2xl bg-slate-950/50 p-6 border border-white/10 backdrop-blur-md">
                                    <ul className="space-y-3 text-sm md:text-base text-slate-300">
                                        <li className="flex items-start gap-3">
                                            <span className="text-amber-400 mt-1">✦</span>
                                            <span>Reunión previa para entender los objetivos del evento</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-amber-400 mt-1">✦</span>
                                            <span>Personalización de efectos con el mensaje corporativo</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-amber-400 mt-1">✦</span>
                                            <span>Coordinación con el equipo de eventos o catering</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-amber-400 mt-1">✦</span>
                                            <span>Puntualidad y profesionalidad absoluta (dress code adaptado)</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-amber-400 mt-1">✦</span>
                                            <span>Seguro de responsabilidad civil</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="text-amber-400 mt-1">✦</span>
                                            <span>Facturación profesional</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* GEO: Guía Rápida de Formatos Corporativos */}
                            <div className="mb-12">
                                <h3 className="text-xl font-[Cinzel] font-bold uppercase tracking-tight text-amber-400 mb-4">
                                    Guía Rápida: Qué Formato de Magia Elegir para Tu Evento
                                </h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left border border-white/10 rounded-2xl overflow-hidden">
                                        <thead>
                                            <tr className="bg-white/5 text-amber-400 uppercase tracking-wider text-xs">
                                                <th className="px-5 py-4 font-medium">Tipo de Evento</th>
                                                <th className="px-5 py-4 font-medium">Formato Recomendado</th>
                                                <th className="px-5 py-4 font-medium">Duración Ideal</th>
                                                <th className="px-5 py-4 font-medium">Nº Invitados</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-slate-300 font-light">
                                            <tr className="border-t border-white/5">
                                                <td className="px-5 py-3 text-white font-medium">Cena de empresa</td>
                                                <td className="px-5 py-3">Close-up itinerante entre mesas</td>
                                                <td className="px-5 py-3">60–90 min</td>
                                                <td className="px-5 py-3">20–150</td>
                                            </tr>
                                            <tr className="border-t border-white/5 bg-white/[0.02]">
                                                <td className="px-5 py-3 text-white font-medium">Cóctel de networking</td>
                                                <td className="px-5 py-3">Magia itinerante en grupos</td>
                                                <td className="px-5 py-3">45–75 min</td>
                                                <td className="px-5 py-3">30–300</td>
                                            </tr>
                                            <tr className="border-t border-white/5">
                                                <td className="px-5 py-3 text-white font-medium">Team building</td>
                                                <td className="px-5 py-3">Taller de magia participativo</td>
                                                <td className="px-5 py-3">90–120 min</td>
                                                <td className="px-5 py-3">10–50</td>
                                            </tr>
                                            <tr className="border-t border-white/5 bg-white/[0.02]">
                                                <td className="px-5 py-3 text-white font-medium">Stand en feria (IFEMA)</td>
                                                <td className="px-5 py-3">Micropases de 5 min en pasillo</td>
                                                <td className="px-5 py-3">4–8 h (jornada)</td>
                                                <td className="px-5 py-3">Ilimitado</td>
                                            </tr>
                                            <tr className="border-t border-white/5">
                                                <td className="px-5 py-3 text-white font-medium">Presentación de producto</td>
                                                <td className="px-5 py-3">Magia integrada en keynote</td>
                                                <td className="px-5 py-3">15–30 min</td>
                                                <td className="px-5 py-3">50–500</td>
                                            </tr>
                                            <tr className="border-t border-white/5 bg-white/[0.02]">
                                                <td className="px-5 py-3 text-white font-medium">Convención o kick-off</td>
                                                <td className="px-5 py-3">Conferencia motivacional + magia</td>
                                                <td className="px-5 py-3">30–45 min</td>
                                                <td className="px-5 py-3">100–1.000</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <p className="text-slate-400 text-xs font-light italic mt-3">
                                    Basado en +200 eventos corporativos realizados en la Comunidad de Madrid.
                                </p>
                            </div>

                            <div className="mb-12">
                                <h3 className="text-xl font-[Cinzel] font-bold uppercase tracking-tight text-amber-400 mb-4">
                                    Zonas de Cobertura para Eventos Corporativos en Madrid
                                </h3>
                                <div className="rounded-2xl bg-slate-950/50 p-6 border border-white/10 backdrop-blur-md">
                                    <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                                        Cubro toda la Comunidad de Madrid para eventos de empresa: Madrid capital (Castellana, Salamanca, Chamberí, Retiro, Chamartín), zona norte (Alcobendas, San Sebastián de los Reyes), zona noroeste (Las Rozas, Pozuelo, Majadahonda, Torrelodones), zona sur (Getafe, Leganés, Móstoles) y centros de convenciones como IFEMA, Palacio de Congresos y WiZink Center. El desplazamiento está incluido en el presupuesto para toda la Comunidad de Madrid.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-slate-950/50 p-6 border border-white/10 backdrop-blur-md">
                                <h3 className="text-xs text-amber-400 uppercase tracking-widest font-bold mb-4">Servicios Corporativos Especializados</h3>
                                <div className="flex flex-wrap gap-3">
                                    <Link href="/empresas/mago-cenas-empresa-madrid" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Mago Cenas de Empresa →
                                    </Link>
                                    <Link href="/empresas/mago-team-building-madrid" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Mago Team Building →
                                    </Link>
                                    <Link href="/empresas/mago-ferias-congresos-madrid" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Mago Ferias y Congresos IFEMA →
                                    </Link>
                                    <Link href="/empresas/mago-conferenciante-madrid" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Mago Conferenciante & Keynotes →
                                    </Link>
                                    <Link href="/empresas/mago-para-restaurantes-madrid" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Mago para Restaurantes →
                                    </Link>
                                    <Link href="/mago-cartomagia-madrid" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Cartomagia de Autor & Close-Up →
                                    </Link>
                                    <Link href="/contratar-mago-madrid" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Tarifas y Reserva Directa →
                                    </Link>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-slate-950/50 p-6 border border-white/10 backdrop-blur-md mt-6">
                                <h3 className="text-xs text-amber-400 uppercase tracking-widest font-bold mb-4">Casos de Éxito Reales</h3>
                                <div className="flex flex-wrap gap-3">
                                    <Link href="/blog/caso-exito-index-exchange-magia-ingles-makaa-gran-via" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Index Exchange · Makaá Gran Vía (EN) →
                                    </Link>
                                    <Link href="/blog/caso-exito-maisons-du-monde-navidad-serrano-madrid" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Maisons du Monde · Calle Serrano →
                                    </Link>
                                    <Link href="/blog/caso-exito-inmobiliaria-altter-cena-navidad-mentalismo" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Inmobiliaria ALTTER · Navidad →
                                    </Link>
                                    <Link href="/blog/caso-exito-movistar-estudiantes-campamento-sierra-nevada" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Movistar Estudiantes · Sierra Nevada →
                                    </Link>
                                    <Link href="/blog/caso-exito-show-magia-el-badulaque-madrid" className="text-sm text-slate-300 hover:text-amber-400 transition-colors border border-white/10 hover:border-amber-400/50 rounded-xl px-4 py-2 bg-white/[0.02]">
                                        Show en Sala · El Badulaque →
                                    </Link>
                                </div>
                            </div>
                    </section>
                </div>
            </main>
        </NavFooterClient>
        </>
    );
}

