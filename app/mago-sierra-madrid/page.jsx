import dynamic from 'next/dynamic';
import Image from 'next/image';
import galleryBlurs from '@/public/images/gallery-blurs.json';
import { locations } from '@/lib/locations';
import NavFooterClient from '@/components/NavFooterClient';
import Link from 'next/link';
import { getGoogleReviewsStats } from '@/lib/googleReviews';

export const revalidate = 86400;
import { WhatsApp, Phone } from '@/components/Icons';

const ContactButtonClient = dynamic(() => import('@/components/ContactButtonClient'), { ssr: false });
const MagicCursor = dynamic(() => import('@/components/VisualEffects').then(mod => mod.MagicCursor), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/VisualEffects').then(mod => mod.ParticleBackground), { ssr: false });
const SierraMadridMap = dynamic(() => import('@/components/SierraMadridMap'), { ssr: false });

export const metadata = {
    title: { absolute: 'Mago en la Sierra de Madrid | Bodas y Eventos Noroeste' },
    description: 'Mago profesional en la sierra de Madrid y zona noroeste (Collado Villalba, Galapagar, El Escorial). Especialista en magia de cerca para bodas y eventos exclusivos.',
    alternates: {
        canonical: 'https://angelruiz.world/mago-sierra-madrid',
    },
    openGraph: {
        url: 'https://angelruiz.world/mago-sierra-madrid',
        title: 'Mago en la Sierra de Madrid | Bodas y Eventos Noroeste',
        description: 'Mago profesional en la sierra de Madrid y zona noroeste. Especialista en magia de cerca para bodas y eventos exclusivos.',
        siteName: 'Ángel Ruiz | Mago e Ilusionista',
        locale: 'es_ES',
        type: 'website',
        images: [{
            url: 'https://angelruiz.world/images/foto-bio.webp',
            width: 1200,
            height: 630,
            alt: 'Ángel Ruiz - Mago en la Sierra de Madrid'
        }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mago en la Sierra de Madrid | Bodas y Eventos Noroeste',
        description: 'Mago profesional en la sierra de Madrid y zona noroeste.',
        images: ['https://angelruiz.world/images/foto-bio.webp'],
    },
};

export default async function MagoSierraMadridHub() {
    const { ratingFormatted, reviewCount } = await getGoogleReviewsStats();
    // Ordenamos para que Torrelodones aparezca primero, pero sin duplicar ya que viene en locations
    const torrelodonesFromLib = locations.find(l => l.slug === 'torrelodones');
    const otherLocations = locations.filter(l => l.slug !== 'torrelodones');
    const allSierraLocations = [torrelodonesFromLib, ...otherLocations];

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Mago en la Sierra de Madrid",
        "provider": {
            "@type": "Person",
            "@id": "https://angelruiz.world/#person",
            "name": "Ángel Ruiz"
        },
        "areaServed": allSierraLocations.map(l => ({ "@type": "City", "name": l.name })),
        "description": "Mago profesional en la sierra de Madrid y zona noroeste. Ilusionismo exclusivo para bodas y eventos.",
        "telephone": "+34648055636",
        "url": "https://angelruiz.world/mago-sierra-madrid"
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
            { "@type": "ListItem", "position": 2, "name": "Mago Sierra Madrid", "item": "https://angelruiz.world/mago-sierra-madrid" }
        ]
    };

    const faqs = [
        { q: "¿Te desplazas a fincas de la sierra de Madrid?", a: "Sí, es mi especialidad. Me desplazo a cualquier finca, restaurante o domicilio particular en toda la Sierra de Guadarrama para ofrecer mis servicios de magia de cerca." },
        { q: "¿Cubres eventos en El Escorial y Collado Villalba?", a: "Sí, ofrezco cobertura total en Collado Villalba, El Escorial y San Lorenzo, garantizando puntualidad y proximidad." },
        { q: "¿Hay coste adicional por desplazamiento en la zona noroeste?", a: "No, al ser un mago local residente en la zona, el desplazamiento está incluido en el presupuesto para los municipios del noroeste y la sierra." },
        { q: "¿Qué tipo de eventos son más habituales en la sierra?", a: "Atiendo principalmente eventos familiares como cumpleaños y aniversarios en villas privadas, así como eventos de empresa y bodas en los espacios rurales exclusivos de la zona." }
    ];

    return (
        <>
            <script 
                type="application/ld+json" 
                dangerouslySetInnerHTML={{ __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "ProfessionalService",
                            "@id": "https://angelruiz.world/#organization",
                            "name": "Ángel Ruiz | Mago e Ilusionista",
                            "url": "https://angelruiz.world",
                            "image": "https://angelruiz.world/images/foto-bio.webp",
                            "telephone": "+34648055636",
                            "priceRange": "€€€",
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": "Zona Noroeste",
                                "addressLocality": "Torrelodones",
                                "addressRegion": "Comunidad de Madrid",
                                "postalCode": "28250",
                                "addressCountry": "ES"
                            }
                        },
                        {
                            ...serviceSchema,
                            "@id": "https://angelruiz.world/mago-sierra-madrid/#service"
                        },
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
                    {/* SECCIÓN 1 — Hero */}
                    <section className="mb-20">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div className="max-w-3xl">
                                <p className="text-amber-400 uppercase tracking-widest text-[11px] font-bold mb-2 drop-shadow-md">
                                    Residente en Torrelodones · Agenda Navidad 2026 &amp; Bodas 2027
                                </p>
                                <h1 className="text-4xl md:text-6xl font-[Cinzel] text-white mb-4 border-b border-amber-500/50 pb-2 font-bold leading-tight">
                                    Mago en la Sierra de Madrid
                                </h1>
                                <p className="text-lg sm:text-xl text-slate-200 font-medium italic mb-5">
                                    Magia de cerca para bodas, fincas y cenas privadas en la zona noroeste (0€ desplazamiento)
                                </p>
                                <div className="space-y-4 text-slate-300 leading-relaxed text-justify">
                                    <p>
                                        Si buscas un <strong>mago en la sierra de Madrid</strong> que no venga de paso desde el otro extremo de la ciudad, juego en casa. Vivo y trabajo en <strong>Torrelodones</strong>, y cada semana actúo en fincas de la <strong>Sierra de Guadarrama</strong> y chalets del eje <strong>A-6</strong> con magia de cerca real, a un palmo de tus invitados y sin escenario.
                                    </p>
                                    <div className="bg-amber-500/5 border-l-2 border-amber-500 p-5 rounded-r-xl italic text-slate-200">
                                        &ldquo;Al estar a 10–20 minutos de Galapagar, Collado Villalba, Las Rozas, El Escorial o Majadahonda, el desplazamiento va incluido y tratas directamente conmigo, sin agencias ni intermediarios.&rdquo;
                                    </div>
                                </div>

                                {/* Prueba social + CTAs above-the-fold */}
                                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                                    <span className="text-amber-400 font-bold">★★★★★ {ratingFormatted}</span>
                                    <span className="text-white/30">·</span>
                                    <span>{reviewCount} reseñas reales en Google</span>
                                    <span className="text-white/30">·</span>
                                    <span className="text-emerald-400 font-medium">Respuesta en &lt;1h</span>
                                </div>

                                <div className="mt-5 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                                    <ContactButtonClient
                                        label="Consultar Fecha en la Sierra"
                                        className="px-6 py-3.5 bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm rounded-xl uppercase tracking-wider hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
                                    />
                                    <a
                                        href="https://wa.me/34648055636?text=Hola%20Ángel,%20busco%20mago%20en%20la%20Sierra%20de%20Madrid%20y%20quiero%20consultar%20disponibilidad"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-400/40 text-emerald-300 font-semibold text-xs sm:text-sm transition-all"
                                    >
                                        <WhatsApp className="w-4 h-4" />
                                        <span>WhatsApp directo</span>
                                    </a>
                                    <a
                                        href="tel:+34648055636"
                                        className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 hover:text-amber-300 font-semibold text-xs sm:text-sm transition-all"
                                    >
                                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                                        <span>648 055 636</span>
                                    </a>
                                </div>
                            </div>
                            
                            {/* Mapa de Google Maps con zona rodeada */}
                            <SierraMadridMap />
                        </div>
                    </section>

                    {/* SECCIÓN VISUAL — FINCAS Y JARDINES DE LA SIERRA */}
                    <section className="mb-24">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                            <div>
                                <span className="text-amber-400 text-xs font-mono uppercase tracking-[0.2em] block mb-2 font-bold">
                                    Escenarios Únicos en la Sierra
                                </span>
                                <h2 className="text-3xl md:text-4xl font-[Cinzel] text-white font-bold">
                                    Magia en Fincas, Jardines y Villas Privadas
                                </h2>
                                <p className="text-slate-400 text-sm max-w-xl mt-1 font-light">
                                    El entorno natural de la Sierra de Guadarrama es el escenario ideal para el ilusionismo de cerca al aire libre.
                                </p>
                            </div>
                            <Link 
                                href="/galeria"
                                className="text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-widest flex items-center gap-2 group transition-all"
                            >
                                <span>Ver Más Fotos</span>
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                {
                                    src: '/images/magia-al-aire-libre-eventos-madrid.webp',
                                    width: 1400,
                                    height: 932,
                                    alt: 'Espectáculo de magia al aire libre en finca de la sierra de Madrid',
                                    title: 'Fincas & Exteriores',
                                    caption: 'Cócteles y recepciones bajo los pinos y jardines de la sierra sin necesidad de escenario.'
                                },
                                {
                                    src: '/images/ilusionista-cocktail-jardin-madrid.webp',
                                    width: 1920,
                                    height: 1278,
                                    alt: 'Magia de cerca en cóctel de boda en la sierra de Madrid',
                                    title: 'Bodas de Ensueño',
                                    caption: 'Intervención dinámica de corrillo en corrillo durante la copa de bienvenida.'
                                },
                                {
                                    src: '/images/mago-rooftop-eventos-privados-madrid.webp',
                                    width: 1600,
                                    height: 1067,
                                    alt: 'Magia en celebración privada en chalet de la zona noroeste',
                                    title: 'Villas & Aniversarios',
                                    caption: 'Celebraciones familiares y cumpleaños de adultos en chalets privados del noroeste.'
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/50 bg-slate-900/60 shadow-xl transition-all flex flex-col justify-between">
                                    <div className="relative w-full aspect-[16/11] overflow-hidden bg-neutral-900">
                                        <Image
                                            src={item.src}
                                            alt={item.alt}
                                            width={item.width}
                                            height={item.height}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            placeholder="blur"
                                            blurDataURL={galleryBlurs[item.src]}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-amber-400/30 text-amber-300 text-[10px] font-semibold uppercase tracking-wider">
                                            {item.title}
                                        </span>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-lg font-[Cinzel] font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-400 text-xs leading-relaxed font-light">
                                            {item.caption}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* SECCIÓN 2 — Grid de municipios */}
                    <section className="mb-24">
                        <h2 className="text-3xl font-[Cinzel] text-white text-center mb-12 border-b border-white/10 pb-4 uppercase tracking-widest">Zonas de Actuación Preferente</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {allSierraLocations.map((loc) => (
                                <Link key={loc.slug} href={`/mago-${loc.slug}`} className="group">
                                    <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-amber-500 transition-all h-full flex flex-col justify-between group-hover:bg-slate-900/40">
                                        <div>
                                            <h3 className="text-xl font-bold text-amber-400 mb-4 font-[Cinzel] group-hover:text-white transition-colors">{loc.name}</h3>
                                            <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                                                {loc.description}
                                            </p>
                                        </div>
                                        <div className="text-amber-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                                            Ver Magia en {loc.name} <span>→</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* SECCIÓN 3 — Texto SEO */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-24 py-12 border-y border-white/5">
                        <div className="space-y-6 text-slate-300 text-sm leading-relaxed text-justify">
                            <h2 className="text-2xl font-[Cinzel] text-white font-bold mb-4">La Ventaja de la Magia Local</h2>
                            <p>
                                Contratar un ilusionista local en la zona noroeste ofrece ventajas competitivas fundamentales. La cercanía permite una coordinación técnica impecable, eliminando los costes de desplazamiento y asegurando una respuesta rápida y flexible. Mi presencia es constante en municipios como <strong>Las Rozas</strong>, <strong>Villalba</strong> o <strong>Galapagar</strong>, lo que me permite conocer a fondo los mejores locales y proveedores de la zona.
                            </p>
                            <p>
                                Los ejes de la <strong>A-6</strong> y la <strong>M-40</strong> son mis rutas habituales hacia el asombro. Atiendo eventos en las <strong>fincas de la sierra</strong> y en los espacios rurales exclusivos del noroeste, donde la magia de cerca se integra de forma orgánica en cócteles al aire libre o cenas privadas de alta gama, elevando la experiencia de los invitados sin complicaciones logísticas.
                            </p>
                        </div>
                        <div className="space-y-6 text-slate-300 text-sm leading-relaxed text-justify">
                            <h2 className="text-2xl font-[Cinzel] text-white font-bold mb-4">Eventos a Medida en la Sierra (2026–2027)</h2>
                            <p>
                                Desde una <Link href="/particulares/bodas" className="text-amber-400 hover:underline">boda en finca bajo los pinos de El Escorial</Link> (agenda 2027 ya abierta) hasta una <Link href="/empresas/mago-cenas-empresa-madrid" className="text-amber-400 hover:underline">cena de empresa o fiesta de Navidad</Link> en los parques empresariales de Las Rozas o Pozuelo. Cada pase se adapta al ritmo real del cóctel o la sobremesa.
                            </p>
                            <p>
                                ¿Organizas un cumpleaños de adultos, aniversario o reunión familiar en tu chalet? Consulta el formato específico de <Link href="/particulares/eventos" className="text-amber-400 hover:underline">magia para eventos y fiestas privadas en Madrid</Link>, o descubre el enfoque completo de <Link href="/" className="text-amber-400 hover:underline">Ángel Ruiz, mago de cerca en Madrid</Link>.
                            </p>
                        </div>
                    </section>

                    {/* SECCIÓN 4 — FAQ */}
                    <section className="mb-24 max-w-4xl mx-auto">
                        <h2 className="text-2xl font-[Cinzel] text-white mb-12 text-center uppercase tracking-widest">Preguntas Frecuentes Sierra</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {faqs.map((faq, index) => (
                                <div key={index} className="bg-white/5 p-6 rounded-xl border border-white/10">
                                    <h3 className="text-amber-400 font-bold mb-3 text-sm">{faq.q}</h3>
                                    <p className="text-slate-400 text-xs leading-relaxed text-justify">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* SECCIÓN 5 — CTA */}
                    <section className="text-center py-16 bg-slate-900/30 rounded-[3rem] border border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
                        <div className="relative z-10 max-w-2xl mx-auto px-6">
                            <h2 className="text-3xl md:text-5xl font-[Cinzel] text-white mb-6 font-bold uppercase">¿Hablamos de tu evento?</h2>
                            <p className="text-base text-slate-300 mb-8 leading-relaxed">
                                Sorprende a tus invitados con una experiencia única en la sierra. Consulta disponibilidad y presupuesto sin compromiso.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <ContactButtonClient label="Solicitar Presupuesto" />
                                <a
                                    href="https://wa.me/34648055636?text=Hola%20Ángel,%20quiero%20consultar%20disponibilidad%20para%20un%20evento%20en%20la%20Sierra%20de%20Madrid"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-400/40 text-emerald-300 font-bold text-sm uppercase tracking-wider transition-all w-full sm:w-auto"
                                >
                                    <WhatsApp className="w-4 h-4" />
                                    <span>WhatsApp: 648 055 636</span>
                                </a>
                            </div>
                        </div>
                    </section>
                </main>
            </NavFooterClient>
        </>
    );
}

