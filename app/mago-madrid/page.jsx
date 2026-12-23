import dynamic from 'next/dynamic';
import Link from 'next/link';
import NavFooterClient from '@/components/NavFooterClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getGoogleReviewsStats } from '@/lib/googleReviews';

export const revalidate = 86400;

const ContactButtonClient = dynamic(() => import('@/components/ContactButtonClient'), { ssr: false });
const MagicCursor = dynamic(() => import('@/components/VisualEffects').then(mod => mod.MagicCursor), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/VisualEffects').then(mod => mod.ParticleBackground), { ssr: false });
const BioCarousel = dynamic(() => import('@/components/BioCarousel'), { ssr: false });

export const metadata = {
    title: { absolute: 'Mago en Madrid Profesional | Bodas y Empresas · Ángel Ruiz' },
    description: '¿Buscas mago en Madrid? Ilusionismo de autor y magia de cerca para bodas y empresas. Formado con DaOrtiz. Presupuesto express en menos de 1h.',
    keywords: ['mago en madrid', 'mago profesional madrid', 'ilusionista madrid', 'mago para eventos madrid', 'contratar mago madrid', 'mago madrid bodas', 'mago madrid empresas', 'show magia madrid', 'mago profesional en madrid'],
    alternates: {
        canonical: 'https://angelruiz.world/mago-madrid',
    },
    openGraph: {
        url: 'https://angelruiz.world/mago-madrid',
        title: 'Mago en Madrid Profesional | Bodas y Empresas · Ángel Ruiz',
        description: '¿Buscas un espectáculo que rompa esquemas? Ilusionismo de autor y magia de cerca en Madrid. Trato directo sin intermediarios.',
        images: [{ url: '/images/foto-bio.webp', width: 1200, height: 630 }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mago en Madrid Profesional | Bodas y Empresas · Ángel Ruiz',
        description: '¿Buscas mago en Madrid? Ilusionismo de autor y magia de cerca para bodas y empresas. Formado con DaOrtiz. Presupuesto express en menos de 1h.',
        images: ['/images/foto-bio.webp']
    }
};

export default async function MagoMadridPage() {
    const { reviewCount } = await getGoogleReviewsStats();
    const schema = {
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
                    "addressLocality": "Madrid",
                    "addressRegion": "Comunidad de Madrid",
                    "addressCountry": "ES"
                },
                "areaServed": {
                    "@type": "City",
                    "name": "Madrid"
                }
            },
            {
                "@type": "Service",
                "@id": "https://angelruiz.world/mago-madrid/#service",
                "name": "Mago en Madrid",
                "provider": {
                    "@type": "Person",
                    "@id": "https://angelruiz.world/#person",
                    "name": "Ángel Ruiz",
                    "url": "https://angelruiz.world/sobre-mi"
                },
                "areaServed": "Madrid",
                "description": "Servicio profesional de ilusionismo y magia de cerca para eventos en Madrid capital y Comunidad de Madrid.",
                "serviceType": "Entertainment",
                "url": "https://angelruiz.world/mago-madrid"
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
                    { "@type": "ListItem", "position": 2, "name": "Mago Madrid", "item": "https://angelruiz.world/mago-madrid" }
                ]
            }
        ]
    };

    return (
        <>
            <link rel="preload" as="image" href="/images/foto-bio.webp" type="image/webp" fetchPriority="high" />

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <NavFooterClient>
                <MagicCursor />
                <ParticleBackground />

                <main>
                <section className="pt-24 pb-16 px-6 max-w-6xl mx-auto relative z-10">
                    <Breadcrumbs />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-20">
                        <div className="relative md:sticky md:top-32 w-full aspect-[4/5] rounded-2xl overflow-hidden border border-slate-800 shadow-xl order-2 md:order-1 group bg-slate-900/50">
                            <BioCarousel 
                                aspectRatio="aspect-[4/5]"
                                alt="Ángel Ruiz mago profesional en Madrid"
                                interval={2000}
                                priority
                            />
                        </div>

                        <div className="order-1 md:order-2">
                            <p className="text-amber-500 uppercase tracking-widest text-[10px] font-bold mb-2 drop-shadow-md">
                                Ilusionismo Profesional | Comunidad de Madrid
                            </p>
                            <h1 className="text-4xl md:text-5xl font-[Cinzel] text-white mb-6 border-b border-amber-500/50 pb-2 font-bold leading-tight uppercase">
                                Mago en Madrid
                            </h1>

                            <div className="space-y-6 text-white text-sm md:text-base leading-relaxed text-justify opacity-90">
                                <p className="border-l-2 border-amber-500 pl-4 py-1">
                                    <span className="text-amber-400 font-bold underline decoration-amber-500/30 text-lg">El ilusionista de referencia en Madrid para quienes buscan asombro real, no trucos genéricos.</span>
                                </p>
                                <p>
                                    Si buscas un <strong className="text-amber-400 font-bold">mago en Madrid</strong> que vaya más allá del entretenimiento convencional, has llegado al lugar correcto. Soy Ángel Ruiz, ilusionista profesional formado en la prestigiosa <strong>Escuela de Dani DaOrtiz</strong>, con más de 10 años transformando eventos en experiencias que tus invitados recordarán durante años.
                                </p>
                                <p>
                                    Mi especialidad es la <strong className="text-amber-400">magia de cerca</strong> (close-up): cartomagia de autor que sucede a centímetros de los ojos del espectador. Sin escenario, sin grandes producciones. Solo técnica pura, psicología y un asombro imposible de explicar.
                                </p>

                                <div className="grid grid-cols-2 gap-4 py-6 border-y border-white/5">
                                    <div className="flex items-start gap-3">
                                        <div className="text-amber-500 font-bold">01</div>
                                        <div>
                                            <p className="text-white font-[Cinzel] text-xs font-bold uppercase">Bodas y Cócteles</p>
                                            <p className="text-slate-400 text-[10px] leading-tight mt-1">Magia itinerante que rompe el hielo y une a los invitados.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="text-amber-500 font-bold">02</div>
                                        <div>
                                            <p className="text-white font-[Cinzel] text-xs font-bold uppercase">Empresas e IFEMA</p>
                                            <p className="text-slate-400 text-[10px] leading-tight mt-1">Marketing experiencial y captación de leads en stands y congresos.</p>
                                        </div>
                                    </div>
                                </div>

                                <p>
                                    Opero desde mi base en la <strong>Sierra de Madrid</strong> (Torrelodones), lo que me permite cubrir con agilidad logística tanto <strong>Madrid centro</strong> (Barrio de Salamanca, Castellana, Retiro) como las zonas empresariales del <strong>eje A-6</strong> (Las Rozas, Pozuelo, Majadahonda) y los grandes centros de convenciones como <strong>IFEMA</strong>.
                                </p>

                                <p className="bg-white/5 p-4 rounded-lg italic text-slate-300">
                                    &ldquo;{reviewCount} reseñas de 5 estrellas en Google. Empresas como Movistar Estudiantes y colegios oficiales ya confían en mi magia para sus eventos corporativos.&rdquo;
                                </p>
                            </div>

                            <div className="mt-12">
                                <ContactButtonClient label="Solicitar Presupuesto en Madrid" />
                            </div>
                        </div>
                    </div>

                    {/* SECCIÓN SEO: EXPERTO EN MAGIA EN MADRID */}
                    <div className="max-w-4xl mx-auto py-12 mb-16 border-y border-white/5 text-center">
                        <h2 className="text-2xl md:text-3xl font-[Cinzel] text-white mb-6 uppercase tracking-widest">
                            El Experto en Magia en Madrid
                        </h2>
                        <p className="text-slate-300 text-sm leading-relaxed mb-6">
                            La diferencia entre un simple animador y un <strong className="text-amber-400">experto en magia en Madrid</strong> reside en la capacidad de adaptar el asombro al contexto exacto de cada evento. Mi formación bajo el sello de la prestigiosa Escuela DaOrtiz y años de trayectoria en el sector premium me permiten ofrecer una experiencia sofisticada, donde la técnica impecable y la psicología del espectador se unen.
                        </p>
                        <p className="text-slate-400 text-xs italic">
                            No ofrezco "shows enlatados", sino diseño de atmósferas mágicas a medida para bodas de lujo y convenciones empresariales.
                        </p>
                    </div>

                    {/* Servicios en Madrid */}
                    <div className="max-w-5xl mx-auto py-16 border-t border-white/5">
                        <h2 className="text-2xl md:text-3xl font-[Cinzel] text-white uppercase tracking-widest text-center mb-12">
                            Servicios de Magia en Madrid
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Link href="/empresas" className="bg-slate-900/40 p-6 rounded-xl border border-white/5 hover:border-amber-500/30 transition-all group">
                                <h3 className="text-amber-400 font-bold text-lg font-[Cinzel] mb-3 group-hover:text-white transition-colors">Magia para Empresas</h3>
                                <p className="text-slate-300 text-sm leading-relaxed">Como <strong className="font-bold">mago para empresas en Madrid</strong>, ofrezco magia corporativa para cenas, ferias en IFEMA y team building.</p>
                                <span className="text-amber-500 text-xs font-bold uppercase tracking-widest mt-4 block">Ver servicios →</span>
                            </Link>
                            <Link href="/particulares/bodas" className="bg-slate-900/40 p-6 rounded-xl border border-white/5 hover:border-amber-500/30 transition-all group">
                                <h3 className="text-amber-400 font-bold text-lg font-[Cinzel] mb-3 group-hover:text-white transition-colors">Magia para Bodas</h3>
                                <p className="text-slate-300 text-sm leading-relaxed">El mejor <strong className="font-bold">mago para bodas en Madrid</strong>. Magia de cóctel y magia de salón para el día más importante en fincas exclusivas.</p>
                                <span className="text-amber-500 text-xs font-bold uppercase tracking-widest mt-4 block">Ver bodas →</span>
                            </Link>
                            <Link href="/particulares/fiestas-cumpleanos-madrid" className="bg-slate-900/40 p-6 rounded-xl border border-white/5 hover:border-amber-500/30 transition-all group">
                                <h3 className="text-amber-400 font-bold text-lg font-[Cinzel] mb-3 group-hover:text-white transition-colors">Cumpleaños y Eventos</h3>
                                <p className="text-slate-300 text-sm leading-relaxed">Cumpleaños de adultos, comuniones, aniversarios y fiestas privadas a domicilio o en restaurante.</p>
                                <span className="text-amber-500 text-xs font-bold uppercase tracking-widest mt-4 block">Ver cumpleaños →</span>
                            </Link>
                        </div>
                    </div>

                    {/* Formatos y Tarifas en Madrid */}
                    <div className="max-w-4xl mx-auto py-12 border-t border-white/5">
                        <h2 className="text-2xl md:text-3xl font-[Cinzel] text-white uppercase tracking-widest text-center mb-8">
                            ¿Qué Formato Encaja en Tu Evento en Madrid?
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300 leading-relaxed font-light">
                            <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/10">
                                <h3 className="text-amber-400 font-[Cinzel] font-bold text-base uppercase mb-2">Magia de Cerca (Cóctel y Mesas)</h3>
                                <p>Ideal para recepciones de bodas, afterworks y cenas de empresa. Sin tarimas ni micrófonos: recorro los grupos realizando <Link href="/mago-close-up-madrid" className="text-amber-400 hover:underline">ilusionismo close-up</Link> y <Link href="/mago-cartomagia-madrid" className="text-amber-400 hover:underline">cartomagia</Link> directamente en manos de los invitados.</p>
                            </div>
                            <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/10">
                                <h3 className="text-amber-400 font-[Cinzel] font-bold text-base uppercase mb-2">Show Participativo de Salón</h3>
                                <p>Pensado para cumpleaños de adultos, comuniones o cierres de cena donde todos los asistentes disfrutan a la vez de un espectáculo de 35 a 60 minutos con humor inteligente y mentalismo.</p>
                            </div>
                        </div>
                        <div className="mt-6 p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <p className="text-xs sm:text-sm text-slate-300">
                                <strong className="text-amber-400">Tarifas transparentes sin agencias:</strong> Particulares desde 300 € · Bodas 450 €–650 € · Empresas 500 €–750 €.
                            </p>
                            <Link href="/contratar-mago-madrid" className="text-xs font-bold uppercase tracking-wider text-amber-400 hover:underline whitespace-nowrap">
                                Ver guía de contratación →
                            </Link>
                        </div>
                    </div>

                    {/* Cobertura geográfica */}
                    <div className="max-w-5xl mx-auto py-16 border-t border-white/5">
                        <h2 className="text-2xl font-[Cinzel] text-white uppercase tracking-widest text-center mb-8">Cobertura en la Comunidad de Madrid</h2>
                        <p className="text-slate-400 text-sm text-center max-w-3xl mx-auto mb-10">
                            Además de Madrid capital, mantengo una presencia constante en la <strong className="text-white">Sierra de Madrid</strong> y los municipios del noroeste, donde soy el mago local de referencia.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <Link href="/mago-sierra-madrid" className="px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-xs font-bold uppercase tracking-widest hover:bg-amber-500 hover:text-slate-950 transition-all">Sierra de Madrid</Link>
                            <Link href="/mago-torrelodones" className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs font-bold uppercase tracking-widest hover:border-amber-500/30 transition-all">Torrelodones</Link>
                            <Link href="/mago-las-rozas" className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs font-bold uppercase tracking-widest hover:border-amber-500/30 transition-all">Las Rozas</Link>
                            <Link href="/mago-pozuelo" className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs font-bold uppercase tracking-widest hover:border-amber-500/30 transition-all">Pozuelo</Link>
                            <Link href="/mago-majadahonda" className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs font-bold uppercase tracking-widest hover:border-amber-500/30 transition-all">Majadahonda</Link>
                            <Link href="/mago-boadilla" className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs font-bold uppercase tracking-widest hover:border-amber-500/30 transition-all">Boadilla</Link>
                            <Link href="/mago-galapagar" className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs font-bold uppercase tracking-widest hover:border-amber-500/30 transition-all">Galapagar</Link>
                            <Link href="/mago-villalba" className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs font-bold uppercase tracking-widest hover:border-amber-500/30 transition-all">Villalba</Link>
                            <Link href="/mago-el-escorial" className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-slate-300 text-xs font-bold uppercase tracking-widest hover:border-amber-500/30 transition-all">El Escorial</Link>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="border-t border-white/5 pt-16 mt-8 max-w-4xl mx-auto">
                        <h2 className="text-2xl font-[Cinzel] text-white mb-12 text-center uppercase tracking-widest">Preguntas Frecuentes</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                                <h3 className="text-amber-400 font-bold mb-3 text-sm">¿Cuánto cuesta contratar un mago en Madrid?</h3>
                                <p className="text-slate-400 text-xs leading-relaxed text-justify">El precio de un mago profesional en Madrid depende del tipo de evento: eventos privados y particulares desde 300€, bodas entre 450€ y 650€, y eventos corporativos o cenas de empresa desde 500€ hasta 750€. Presupuesto cerrado sin comisiones de agencia.</p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                                <h3 className="text-amber-400 font-bold mb-3 text-sm">¿Qué tipo de magia es mejor para un evento en Madrid?</h3>
                                <p className="text-slate-400 text-xs leading-relaxed text-justify">La magia de cerca (close-up) es la más demandada en Madrid para cócteles, bodas y cenas de empresa. Se realiza a centímetros del espectador sin necesidad de escenario.</p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                                <h3 className="text-amber-400 font-bold mb-3 text-sm">¿Te desplazas a cualquier zona de Madrid?</h3>
                                <p className="text-slate-400 text-xs leading-relaxed text-justify">Sí. Cubro Madrid capital, la zona noroeste (Las Rozas, Pozuelo, Majadahonda), la Sierra de Madrid y los centros de convenciones como IFEMA.</p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                                <h3 className="text-amber-400 font-bold mb-3 text-sm">¿Puedo personalizar el espectáculo?</h3>
                                <p className="text-slate-400 text-xs leading-relaxed text-justify">Cada actuación es diseñada a medida. Puedo integrar mensajes corporativos, adaptar el tono al protocolo de tu empresa o crear momentos especiales para los novios en una boda.</p>
                            </div>
                        </div>
                    </div>
                </section>
                </main>
            </NavFooterClient>
        </>
    );
}

