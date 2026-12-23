import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import FAQItem from '@/components/FAQItem';
import NavFooterClient from '@/components/NavFooterClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getGoogleReviewsStats } from '@/lib/googleReviews';

export const revalidate = 86400;

const ContactButtonClient = dynamic(() => import('@/components/ContactButtonClient'), { ssr: false });
const MagicCursor = dynamic(() => import('@/components/VisualEffects').then(mod => mod.MagicCursor), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/VisualEffects').then(mod => mod.ParticleBackground), { ssr: false });

const FadeIn = ({ children, className = "" }) => (
    <div className={`transition-all duration-500 ease-out ${className}`}>{children}</div>
);

export async function generateMetadata() {
    const { reviewCount } = await getGoogleReviewsStats();
    const description = `Sorprende a tus invitados en el cóctel y banquete de tu boda en Madrid y la Sierra. Magia de cerca sin tiempos muertos (450€–650€), ${reviewCount} reseñas 5★.`;

    return {
        title: { absolute: 'Mago para Bodas en Madrid | Cóctel y Banquete · 450€–650€' },
        description,
        keywords: ['mago para bodas', 'mago para bodas madrid', 'mago bodas madrid', 'contratar mago boda madrid', 'mago coctel boda madrid', 'ilusionista bodas madrid', 'mago para bodas precio madrid', 'mago boda noroeste madrid', 'entretenimiento bodas madrid', 'mago para mi boda madrid'],
        alternates: {
            canonical: 'https://angelruiz.world/particulares/bodas',
        },
        openGraph: {
            url: 'https://angelruiz.world/particulares/bodas',
            title: 'Mago para Bodas en Madrid | Cóctel y Banquete · 450€–650€',
            description,
            images: [{ url: '/images/boda-magia-madrid.webp', width: 1200, height: 630 }],
        },
        twitter: {
            card: 'summary_large_image',
            title: 'Mago para Bodas en Madrid | Cóctel y Banquete · 450€–650€',
            description: 'Magia de cerca para el cóctel y banquete de tu boda en Madrid (450€–650€). Trato directo sin agencias.',
            images: ['/images/boda-magia-madrid.webp'],
        },
    };
}

const weddingFaqs = [
    { name: "¿Cuál es el mejor momento para la magia en una boda?", acceptedAnswer: { text: "El cóctel de bienvenida es el momento estrella para la magia de cerca, ya que ayuda a romper el hielo entre los invitados. También es muy efectiva durante el banquete para amenizar las esperas entre platos." } },
    { name: "¿Qué tipo de magia se realiza?", acceptedAnswer: { text: "Me especializo en magia de cerca (Close-up) y magia itinerante. Son efectos impactantes realizados con cartas, monedas y objetos de los invitados, a escasos centímetros de sus ojos." } },
    { name: "¿Cuáles son las mejores fincas para bodas en Madrid donde actúas?", acceptedAnswer: { text: "Trabajo habitualmente en las fincas más exclusivas y bonitas de Madrid y la Sierra, adaptando mi magia de cerca a entornos al aire libre y cócteles elegantes. Si buscas las mejores fincas para bodas en Madrid, te recomiendo contactarme para asesorarte sobre espacios donde el ilusionismo encaja a la perfección." } },
    { name: "¿Te desplazas fuera de Madrid?", acceptedAnswer: { text: "Sí, cubro eventos en toda España, aunque mi actividad principal se centra en la Comunidad de Madrid y la zona noroeste (Torrelodones, Las Rozas, Majadahonda)." } },
    { name: "¿Con cuánta antelación debo contratar al mago para mi boda?", acceptedAnswer: { text: "Lo ideal es reservar con al menos 3 a 6 meses de antelación, especialmente si tu boda es en temporada alta (mayo a octubre). Las fechas más demandadas se reservan rápido, así que cuanto antes me contactes, más fácil será garantizar disponibilidad para tu día." } },
    { name: "¿Cuánto tiempo dura la actuación en una boda?", acceptedAnswer: { text: "La duración habitual es de 1 hora y media a 2 horas, aunque se adapta al formato de tu boda. Si solo quieres magia durante el cóctel, con 1 hora suele ser suficiente. Si prefieres cubrir también parte del banquete, ampliamos a 2 horas para que todos los invitados disfruten de la experiencia." } },
    { name: "¿Puedes coordinar con el wedding planner o el catering?", acceptedAnswer: { text: "Por supuesto, es algo que hago siempre. Me pongo en contacto con tu wedding planner, con el maître o con el responsable de la finca para coordinar los tiempos de mi actuación. Así me aseguro de no interrumpir momentos clave como el corte de tarta, los discursos o el primer baile." } },
    { name: "¿Actúas en fincas fuera de Madrid?", acceptedAnswer: { text: "Sí, actúo en toda España. Mi zona principal de trabajo es la Comunidad de Madrid y la Sierra noroeste (Torrelodones, Las Rozas, El Escorial, Majadahonda), pero me desplazo sin problema a fincas en Toledo, Segovia, Ávila o cualquier otra provincia." } },
    { name: "¿La magia es apta para todos los invitados, incluidos niños?", acceptedAnswer: { text: "Totalmente. Mi magia de cerca es visual, participativa y apta para todas las edades. Los niños disfrutan tanto como los adultos, y de hecho suelen ser los más expresivos cuando ven un efecto imposible. Es magia elegante, cercana y pensada para que todos se lleven un recuerdo especial de tu boda." } }
];

export default async function BodasDetailPage() {
    const { reviewCount } = await getGoogleReviewsStats();
    const serviceSchema = {
        "@type": "Service",
        "@id": "https://angelruiz.world/particulares/bodas/#service",
        "name": "Mago para Bodas en Madrid",
        "provider": {
            "@type": "Person",
            "@id": "https://angelruiz.world/#person",
            "name": "Ángel Ruiz",
            "url": "https://angelruiz.world/sobre-mi"
        },
        "areaServed": "Comunidad de Madrid",
        "description": "Servicio profesional de ilusionismo y magia de cerca para cócteles y banquetes de bodas en Madrid.",
        "serviceType": "Magia de Cerca para Bodas",
        "url": "https://angelruiz.world/particulares/bodas"
    };

    const breadcrumbSchema = {
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
            { "@type": "ListItem", "position": 2, "name": "Mago para Bodas en Madrid", "item": "https://angelruiz.world/particulares/bodas" }
        ]
    };

    return (
        <>
            <link rel="preload" as="image" href="/images/boda-magia-madrid.webp" type="image/webp" fetchPriority="high" />
            <script 
                type="application/ld+json" 
                dangerouslySetInnerHTML={{ __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "ProfessionalService",
                            "@id": "https://angelruiz.world/#organization",
                            "name": "Ángel Ruiz Mago e Ilusionista",
                            "url": "https://angelruiz.world",
                            "image": "https://angelruiz.world/images/foto-bio.webp",
                            "telephone": "+34648055636",
                            "hasMap": "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
                            "sameAs": [
                                "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
                                "https://www.instagram.com/angellruuiz",
                                "https://www.tiktok.com/@angellruuiz",
                                "https://www.youtube.com/@angellruuiz"
                            ],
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
                            "@type": "Service",
                            "@id": "https://angelruiz.world/particulares/bodas/#service",
                            "offers": {
                                "@type": "AggregateOffer",
                                "lowPrice": "450",
                                "highPrice": "650",
                                "priceCurrency": "EUR"
                            }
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

                <main className="relative z-10 pt-32 pb-32 px-6 max-w-7xl mx-auto font-sans">
                    <Breadcrumbs />
                    
                    {/* Hero Section */}
                    <div className="flex flex-col-reverse lg:flex-row gap-16 lg:gap-24 items-center mb-24">
                        <FadeIn className="flex-1 space-y-8" y={40}>
                            <div className="inline-block px-4 py-2 rounded-full border border-[#d4a853]/30 bg-[#d4a853]/5">
                                <span className="text-[#d4a853] text-xs font-semibold tracking-widest uppercase">
                                    Bodas en Madrid y Sierra
                                </span>
                            </div>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-[Cinzel] text-white font-bold leading-[1.1] tracking-tight">
                                Mago para Bodas <br/><span className="text-[#d4a853] italic font-light">en Madrid</span>
                            </h1>
                            <p className="text-lg text-slate-300 leading-relaxed max-w-xl font-light">
                                Recuerdos inolvidables construidos en el momento perfecto. La magia de Ángel Ruiz aporta esas emociones de asombro y elegancia que convierten un cóctel de boda en una experiencia legendaria para todos tus invitados. Un día inolvidable merece detalles a la altura.
                            </p>
                            <div className="pt-4 flex flex-wrap gap-4 items-center">
                                <ContactButtonClient label="Solicitar Disponibilidad" />
                                <a
                                    href="https://wa.me/34648055636?text=%C2%A1Hola%20%C3%81ngel!%20Nos%20casamos%20y%20nos%20gustar%C3%ADa%20consultar%20disponibilidad%20y%20fechas%20para%20nuestra%20boda%20en%20Madrid"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-5 rounded-full border border-[#d4a853]/40 bg-[#d4a853]/10 text-white font-medium hover:bg-[#d4a853]/20 hover:border-[#d4a853] transition-all text-xs tracking-wider uppercase inline-flex items-center gap-2"
                                >
                                    <span>WhatsApp Directo</span>
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                </a>
                            </div>
                        </FadeIn>
                        
                        <FadeIn className="flex-1 relative w-full aspect-[4/5] lg:aspect-[3/4]" delay={0.2}>
                            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden">
                                <Image
                                    src="/images/boda-magia-madrid.webp"
                                    alt="Mago de bodas en Madrid Angel Ruiz creando recuerdos inolvidables"
                                    width={800}
                                    height={1200}
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 550px"
                                    className="absolute inset-0 w-full h-full object-cover object-top"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
                            </div>
                        </FadeIn>
                    </div>

                    {/* Ficha Técnica GEO Extractable: Máxima Citabilidad para AI Overviews y Perplexity */}
                    <FadeIn y={20} className="mb-20">
                        <section aria-labelledby="ficha-tecnica-bodas" className="rounded-3xl bg-slate-950/70 border border-[#d4a853]/25 backdrop-blur-xl p-8 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8">
                                <div>
                                    <span className="text-[#d4a853] text-xs font-mono uppercase tracking-widest font-semibold">
                                        ✦ Guía Rápida & Datos Oficiales 2026
                                    </span>
                                    <h2 id="ficha-tecnica-bodas" className="text-2xl md:text-3xl font-[Cinzel] font-bold text-white mt-1">
                                        Ficha Técnica: Magia para Bodas en Madrid
                                    </h2>
                                </div>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#d4a853]/10 border border-[#d4a853]/30 text-xs text-[#d4a853] font-medium w-fit">
                                    <span>✓ Datos verificados para contratación directa</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                                    <div className="text-xs text-slate-300 uppercase tracking-wider font-medium">Inversión Orientativa</div>
                                    <div className="text-2xl font-[Cinzel] font-bold text-[#d4a853]">450 € – 650 €</div>
                                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                                        Sin intermediarios ni comisiones de agencia. Tarifa cerrada y transparente.
                                    </p>
                                </div>

                                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                                    <div className="text-xs text-slate-300 uppercase tracking-wider font-medium">Momento Recomendado</div>
                                    <div className="text-2xl font-[Cinzel] font-bold text-white">Cóctel de Boda</div>
                                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                                        Duración 1,5 a 2,5 horas. Dinamiza corrillos y elimina cualquier tiempo muerto.
                                    </p>
                                </div>

                                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                                    <div className="text-xs text-slate-300 uppercase tracking-wider font-medium">Cobertura Geográfica</div>
                                    <div className="text-2xl font-[Cinzel] font-bold text-white">Madrid y Sierra</div>
                                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                                        Fincas de Madrid, El Escorial, Toledo, Guadalajara y toda la zona centro.
                                    </p>
                                </div>

                                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                                    <div className="text-xs text-slate-300 uppercase tracking-wider font-medium">Antelación de Reserva</div>
                                    <div className="text-2xl font-[Cinzel] font-bold text-[#d4a853]">3 a 6 Meses</div>
                                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                                        Fechas de temporada alta (mayo a octubre) se bloquean con antelación previa.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
                                <p className="font-light">
                                    <strong className="text-slate-200 font-normal">Requisitos técnicos:</strong> Ninguno. Magia 100% interactiva de cerca en las manos de los invitados, adaptable a interiores y exteriores.
                                </p>
                                <a 
                                    href="https://wa.me/34648055636?text=Hola%20Ángel,%20queremos%20consultar%20disponibilidad%20para%20nuestra%20boda" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-[#d4a853] hover:text-white transition-colors font-medium whitespace-nowrap self-start sm:self-auto"
                                >
                                    <span>Consultar fecha por WhatsApp</span>
                                    <span>→</span>
                                </a>
                            </div>
                        </section>
                    </FadeIn>

                    {/* Storytelling Emocional */}
                    <FadeIn y={30} className="py-24 border-t border-white/5">
                        <div className="max-w-4xl mx-auto space-y-8">
                            <h2 className="text-3xl md:text-5xl font-[Cinzel] text-white mb-8 text-center">El miedo al silencio: Que ningún invitado se aburra</h2>
                            <p className="text-slate-300 font-light text-lg leading-relaxed text-justify">
                                Has pasado meses planificando cada detalle: las flores, el menú, la música, la finca perfecta. Pero hay algo que a menudo escapa al control de los novios: los tiempos muertos. Ese momento durante el cóctel o entre platos en el que los grupos que no se conocen se quedan en silencio, mirando sus teléfonos, esperando a que ocurra algo. Es el gran temor de cualquier pareja: que sus invitados se aburran en su día más especial.
                            </p>
                            <p className="text-slate-300 font-light text-lg leading-relaxed text-justify">
                                Aquí es donde la magia interviene no como un simple espectáculo, sino como un <strong className="text-white font-normal">catalizador social</strong>. Una sorpresa elegante que irrumpe en el momento exacto. Imagina a ese grupo de compañeros de trabajo que apenas conocen a la familia, estallando en carcajadas y gritos de asombro porque una carta ha desaparecido en sus propias manos. De repente, tienen un tema de conversación. De repente, el hielo se ha roto. De repente, tu boda pasa de ser "una boda más" a ser <em>la boda</em> de la que hablarán durante años. Magia familiar y sofisticada que une a las personas.
                            </p>
                        </div>
                    </FadeIn>

                    {/* Timeline del Evento */}
                    <FadeIn y={30} className="py-24 border-t border-white/5">
                        <div className="text-center mb-20">
                            <h2 className="text-3xl md:text-4xl font-[Cinzel] text-white mb-6">Timeline del Evento: El Asombro Paso a Paso</h2>
                            <p className="text-slate-400 font-light text-base max-w-2xl mx-auto">
                                Descubre cómo la magia se integra orgánicamente en cada fase de tu celebración para garantizar un día inolvidable.
                            </p>
                        </div>

                        <div className="space-y-12 max-w-5xl mx-auto">
                            {/* Recepción */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#111111]/80 rounded-[2rem] p-10 border border-white/5 relative overflow-hidden group">
                                <div className="md:col-span-3 text-center md:text-left border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6">
                                    <span className="text-[#d4a853] font-[Cinzel] text-xl block mb-2">Fase 1</span>
                                    <h3 className="text-2xl font-[Cinzel] text-white">La Recepción</h3>
                                </div>
                                <div className="md:col-span-9">
                                    <p className="text-slate-300 font-light leading-relaxed text-justify">
                                        Mientras los invitados van llegando a la finca y vosotros quizá estáis terminando la sesión de fotos, el ambiente puede sentirse un poco frío. Empiezo a acercarme a los primeros grupos con pequeños milagros visuales. Magia rápida, directa, que despierta sonrisas y genera la primera sorpresa del día.
                                    </p>
                                </div>
                            </div>

                            {/* Cóctel */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#111111]/80 rounded-[2rem] p-10 border border-white/5 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4a853]/5 rounded-full blur-[80px] -mr-20 -mt-20 transition-opacity group-hover:opacity-100 opacity-50" />
                                <div className="md:col-span-3 text-center md:text-left border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6">
                                    <span className="text-[#d4a853] font-[Cinzel] text-xl block mb-2">Fase 2</span>
                                    <h3 className="text-2xl font-[Cinzel] text-white">El Cóctel</h3>
                                </div>
                                <div className="md:col-span-9 relative z-10">
                                    <p className="text-slate-300 font-light leading-relaxed text-justify">
                                        El momento estrella. Me muevo ágilmente entre los invitados, realizando magia de cerca (Close-up). Las reacciones son explosivas. El sonido de los aplausos y las risas se contagia por todo el jardín. Es el momento perfecto para crear recuerdos inolvidables y fotografías llenas de emoción espontánea.
                                    </p>
                                </div>
                            </div>

                            {/* Banquete */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#111111]/80 rounded-[2rem] p-10 border border-white/5 relative overflow-hidden group">
                                <div className="md:col-span-3 text-center md:text-left border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6">
                                    <span className="text-[#d4a853] font-[Cinzel] text-xl block mb-2">Fase 3</span>
                                    <h3 className="text-2xl font-[Cinzel] text-white">El Banquete</h3>
                                </div>
                                <div className="md:col-span-9">
                                    <p className="text-slate-300 font-light leading-relaxed text-justify">
                                        Intervenciones sutiles mesa a mesa entre plato y plato. Me coordino con el maître para no entorpecer el servicio. Magia elegante y participación colectiva en la mesa para mantener la energía alta y evitar los clásicos bajones de ritmo durante la comida.
                                    </p>
                                </div>
                            </div>

                            {/* Sobremesa */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#111111]/80 rounded-[2rem] p-10 border border-white/5 relative overflow-hidden group">
                                <div className="md:col-span-3 text-center md:text-left border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6">
                                    <span className="text-[#d4a853] font-[Cinzel] text-xl block mb-2">Fase 4</span>
                                    <h3 className="text-2xl font-[Cinzel] text-white">La Sobremesa</h3>
                                </div>
                                <div className="md:col-span-9">
                                    <p className="text-slate-300 font-light leading-relaxed text-justify">
                                        Justo antes del baile, un efecto especial dedicado exclusivamente a los novios. Un momento íntimo, cargado de emoción y significado, que servirá de puente perfecto hacia la fiesta. Una sorpresa que atesoraréis para siempre.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Experiencia Section */}
                    <div className="py-24 border-t border-white/5">
                        <FadeIn y={20} className="max-w-4xl mx-auto text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-[Cinzel] text-white mb-6">Tranquilidad y Exclusividad</h2>
                            <p className="text-slate-300 font-light text-lg leading-relaxed">
                                Un servicio diseñado para que el día de tu boda solo tengas que disfrutar. Me coordino directamente con tu wedding planner o la finca para asegurar que cada momento ocurra en su tiempo exacto.
                            </p>
                        </FadeIn>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
                            {[
                                { title: "Cero Estrés", desc: "Coordinación total con catering y planners. No tienes que preocuparte por nada logístico." },
                                { title: "Zona Noroeste", desc: "Desplazamiento incluido a las mejores fincas de Madrid, Torrelodones y la Sierra." },
                                { title: "Magia Premium", desc: "Formado bajo la tutela de los mejores ilusionistas, con un estilo elegante y no invasivo." }
                            ].map((item, idx) => (
                                <FadeIn key={idx} delay={idx * 0.15} y={20}>
                                    <div className="h-full bg-transparent border border-white/5 p-8 rounded-3xl text-center hover:bg-white/[0.02] transition-colors">
                                        <h3 className="text-white font-medium mb-3 text-xl">{item.title}</h3>
                                        <p className="text-slate-400 text-sm font-light leading-relaxed">{item.desc}</p>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>

                    {/* FAQ & Blog Section */}
                    <div className="py-24 border-t border-white/5">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                            <FadeIn>
                                <h2 className="text-3xl font-[Cinzel] text-white mb-8">Preguntas Frecuentes</h2>
                                <div className="space-y-4">
                                    {weddingFaqs.map((faq, index) => (
                                <FAQItem key={index} faq={faq} />
                            ))}
                                </div>
                            </FadeIn>
                            <FadeIn delay={0.2}>
                                <h2 className="text-3xl font-[Cinzel] text-white mb-8">Inspiración para tu Enlace</h2>
                                <div className="space-y-6">
                                    <a href="/blog/cuanto-cuesta-mago-boda-madrid" className="block p-8 rounded-3xl bg-gradient-to-br from-[#111111] to-[#1a1a1a] border border-white/5 hover:border-[#d4a853]/30 transition-all">
                                        <span className="text-[#d4a853] text-[10px] uppercase tracking-widest mb-3 block">Transparencia</span>
                                        <h3 className="text-white text-xl mb-2">¿Cuánto cuesta un mago para boda?</h3>
                                        <p className="text-slate-400 font-light text-sm">Guía completa de precios y formatos en Madrid.</p>
                                    </a>
                                    <a href="/blog/ideas-originales-entretenimiento-bodas-madrid" className="block p-8 rounded-3xl bg-gradient-to-br from-[#111111] to-[#1a1a1a] border border-white/5 hover:border-[#d4a853]/30 transition-all">
                                        <span className="text-[#d4a853] text-[10px] uppercase tracking-widest mb-3 block">Ideas Creativas</span>
                                        <h3 className="text-white text-xl mb-2">10 Ideas de Entretenimiento</h3>
                                        <p className="text-slate-400 font-light text-sm">Sorprende a tus invitados con detalles únicos.</p>
                                    </a>
                                </div>
                            </FadeIn>
                        </div>
                    </div>

                    {/* SEO Content Section: Mago para Bodas en Madrid */}
                    <FadeIn y={30} className="py-24 border-t border-white/5">
                        <div className="max-w-5xl mx-auto space-y-20">
                            <div className="text-center">
                                <h2 className="text-3xl md:text-5xl font-[Cinzel] text-white mb-6">Mago para Bodas en Madrid: Todo Lo Que Necesitas Saber</h2>
                                <p className="text-slate-400 font-light text-lg max-w-3xl mx-auto">
                                    Guía completa sobre contratar un mago profesional para tu boda en Madrid: precios, mejores fincas, testimonios reales y por qué Ángel Ruiz es la elección de confianza.
                                </p>
                            </div>

                            {/* Precios */}
                            <div className="space-y-8">
                                <h3 className="text-2xl md:text-3xl font-[Cinzel] text-white">¿Cuánto Cuesta un Mago para Bodas en Madrid?</h3>
                                <p className="text-slate-300 font-light text-lg leading-relaxed">
                                    El precio de un mago profesional para bodas en Madrid varía según la duración y el formato elegido. Como referencia orientativa:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                    <div className="bg-[#111111]/80 rounded-[2rem] p-8 border border-white/5 text-center space-y-4">
                                        <span className="text-[#d4a853] font-[Cinzel] text-sm uppercase tracking-widest block">Solo Cóctel</span>
                                        <span className="text-white text-3xl font-[Cinzel] block">desde 450€</span>
                                        <p className="text-slate-400 text-sm font-light">Duración: 1 – 1,5 horas</p>
                                    </div>
                                    <div className="bg-[#111111]/80 rounded-[2rem] p-8 border border-[#d4a853]/30 text-center space-y-4 relative">
                                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#d4a853] text-black text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">Popular</span>
                                        <span className="text-[#d4a853] font-[Cinzel] text-sm uppercase tracking-widest block">Cóctel + Banquete</span>
                                        <span className="text-white text-3xl font-[Cinzel] block">desde 550€</span>
                                        <p className="text-slate-400 text-sm font-light">Duración: 1,5 – 2 horas</p>
                                    </div>
                                    <div className="bg-[#111111]/80 rounded-[2rem] p-8 border border-white/5 text-center space-y-4">
                                        <span className="text-[#d4a853] font-[Cinzel] text-sm uppercase tracking-widest block">Experiencia Completa</span>
                                        <span className="text-white text-3xl font-[Cinzel] block">desde 650€</span>
                                        <p className="text-slate-400 text-sm font-light">Efecto especial para novios (2h+)</p>
                                    </div>
                                </div>
                                <div className="bg-[#111111]/80 rounded-[2rem] p-8 border border-white/5">
                                    <p className="text-slate-400 font-light text-sm leading-relaxed">
                                        <strong className="text-slate-300 font-normal">Nota:</strong> Los precios incluyen desplazamiento a cualquier punto de la Comunidad de Madrid, reunión previa de coordinación y seguro de responsabilidad civil. Para consultar disponibilidad y recibir un presupuesto personalizado, <a href="/#contacto" className="text-[#d4a853] hover:underline">contacta directamente</a>.
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-4 pt-2">
                                    <a href="/blog/cuanto-cuesta-mago-boda-madrid" className="inline-flex items-center text-[#d4a853] hover:underline text-sm font-light gap-2">
                                        Leer guía completa de precios →
                                    </a>
                                    <a href="/blog/mago-bodas-2027-madrid-reserva-fechas" className="inline-flex items-center text-[#d4a853] hover:underline text-sm font-light gap-2">
                                        ¿Te casas en 2027? Guía de fechas y tendencias →
                                    </a>
                                </div>
                            </div>

                            {/* Mejores Fincas */}
                            <div className="space-y-8">
                                <h3 className="text-2xl md:text-3xl font-[Cinzel] text-white">Las Mejores Fincas para Bodas con Magia en Madrid</h3>
                                <p className="text-slate-300 font-light text-lg leading-relaxed text-justify">
                                    He tenido el privilegio de actuar en algunas de las fincas más exclusivas de Madrid y alrededores. La magia de cerca se adapta perfectamente tanto a jardines al aire libre como a salones interiores. Algunas de las zonas donde más actuamos:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="bg-[#111111]/80 rounded-[2rem] p-8 border border-white/5 space-y-3">
                                        <h4 className="text-white font-[Cinzel] text-lg">Sierra de Madrid</h4>
                                        <p className="text-slate-400 font-light text-sm">Torrelodones, El Escorial, Cercedilla. Fincas con encanto rodeadas de naturaleza, perfectas para cócteles al aire libre.</p>
                                    </div>
                                    <div className="bg-[#111111]/80 rounded-[2rem] p-8 border border-white/5 space-y-3">
                                        <h4 className="text-white font-[Cinzel] text-lg">Zona Noroeste</h4>
                                        <p className="text-slate-400 font-light text-sm">Las Rozas, Majadahonda, Pozuelo. Espacios exclusivos y bien comunicados para celebraciones de alto nivel.</p>
                                    </div>
                                    <div className="bg-[#111111]/80 rounded-[2rem] p-8 border border-white/5 space-y-3">
                                        <h4 className="text-white font-[Cinzel] text-lg">Madrid Capital</h4>
                                        <p className="text-slate-400 font-light text-sm">Retiro, Casa de Campo, La Quinta de los Molinos. Venues urbanos con personalidad y estilo.</p>
                                    </div>
                                    <div className="bg-[#111111]/80 rounded-[2rem] p-8 border border-white/5 space-y-3">
                                        <h4 className="text-white font-[Cinzel] text-lg">Sur de Madrid</h4>
                                        <p className="text-slate-400 font-light text-sm">Aranjuez, Ciempozuelos, Getafe. Fincas con historia y amplios jardines ideales para bodas grandes.</p>
                                    </div>
                                </div>
                                <a href="/blog/mejores-fincas-bodas-madrid-magia" className="inline-flex items-center text-[#d4a853] hover:underline text-sm font-light gap-2">
                                    Descubre las mejores fincas para bodas con magia →
                                </a>
                            </div>

                            {/* Testimonios Reales */}
                            <div className="space-y-8">
                                <h3 className="text-2xl md:text-3xl font-[Cinzel] text-white">Cómo Es la Experiencia: Testimonio Real</h3>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    <div className="bg-[#111111]/80 rounded-[2rem] p-10 border border-white/5 space-y-6 relative">
                                        <span className="text-[#d4a853] text-6xl font-[Cinzel] leading-none absolute top-6 left-8 opacity-30">{'\u201C'}</span>
                                        <blockquote className="text-slate-300 font-light text-base leading-relaxed italic pt-8">
                                            Ángel fue el mejor acierto de nuestra boda. Durante el cóctel, todos los invitados estaban encantados con su magia de cerca. El efecto final dedicado a nosotros nos emocionó profundamente. Meses después, nuestros amigos siguen hablando de él.
                                        </blockquote>
                                        <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                                            <div>
                                                <p className="text-white font-medium text-sm">María y Carlos</p>
                                                <p className="text-slate-300 text-xs font-light">Boda en Finca El Campillo, 2025</p>
                                            </div>
                                            <div className="ml-auto flex gap-0.5">
                                                {[...Array(5)].map((_, i) => (<span key={i} className="text-[#d4a853] text-sm">★</span>))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-[#111111]/80 rounded-[2rem] p-10 border border-white/5 space-y-6 relative">
                                        <span className="text-[#d4a853] text-6xl font-[Cinzel] leading-none absolute top-6 left-8 opacity-30">{'\u201C'}</span>
                                        <blockquote className="text-slate-300 font-light text-base leading-relaxed italic pt-8">
                                            Contratamos a Ángel por recomendación de nuestra wedding planner y fue un acierto total. La magia fue elegante, divertida y perfecta para romper el hielo entre las dos familias. Un profesional impecable.
                                        </blockquote>
                                        <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                                            <div>
                                                <p className="text-white font-medium text-sm">Laura y Javier</p>
                                                <p className="text-slate-300 text-xs font-light">Boda en Sierra de Madrid, 2026</p>
                                            </div>
                                            <div className="ml-auto flex gap-0.5">
                                                {[...Array(5)].map((_, i) => (<span key={i} className="text-[#d4a853] text-sm">★</span>))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* GEO: Tabla Comparativa de Entretenimiento para Bodas */}
                            <div className="space-y-8">
                                <h3 className="text-2xl md:text-3xl font-[Cinzel] text-white">Magia de Cerca vs. Otros Entretenimientos para Bodas</h3>
                                <p className="text-slate-400 font-light text-base leading-relaxed">
                                    Antes de decidir, compara los formatos de entretenimiento más populares para bodas en Madrid según criterios clave:
                                </p>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-left border border-white/10 rounded-2xl overflow-hidden">
                                        <thead>
                                            <tr className="bg-white/5 text-amber-400 uppercase tracking-wider text-xs">
                                                <th className="px-5 py-4 font-medium">Criterio</th>
                                                <th className="px-5 py-4 font-medium">Mago de Cerca</th>
                                                <th className="px-5 py-4 font-medium">DJ / Música</th>
                                                <th className="px-5 py-4 font-medium">Photocall</th>
                                                <th className="px-5 py-4 font-medium">Show Escenario</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-slate-300 font-light">
                                            <tr className="border-t border-white/5">
                                                <td className="px-5 py-3 text-white font-medium">Rompe el hielo entre familias</td>
                                                <td className="px-5 py-3 text-emerald-400">Sí (efecto inmediato)</td>
                                                <td className="px-5 py-3">No directamente</td>
                                                <td className="px-5 py-3">Parcial</td>
                                                <td className="px-5 py-3">No (pasivo)</td>
                                            </tr>
                                            <tr className="border-t border-white/5 bg-white/[0.02]">
                                                <td className="px-5 py-3 text-white font-medium">Funciona durante el cóctel</td>
                                                <td className="px-5 py-3 text-emerald-400">Perfecto</td>
                                                <td className="px-5 py-3">Ambiente, no interacción</td>
                                                <td className="px-5 py-3">Solo si hay cola</td>
                                                <td className="px-5 py-3">No (necesita escenario)</td>
                                            </tr>
                                            <tr className="border-t border-white/5">
                                                <td className="px-5 py-3 text-white font-medium">Necesita montaje / equipo</td>
                                                <td className="px-5 py-3 text-emerald-400">Ninguno</td>
                                                <td className="px-5 py-3">Equipo de sonido</td>
                                                <td className="px-5 py-3">Estructura + fondo</td>
                                                <td className="px-5 py-3">Tarima + luces + sonido</td>
                                            </tr>
                                            <tr className="border-t border-white/5 bg-white/[0.02]">
                                                <td className="px-5 py-3 text-white font-medium">Apto para todas las edades</td>
                                                <td className="px-5 py-3 text-emerald-400">Sí (niños a abuelos)</td>
                                                <td className="px-5 py-3">Solo si hay variedad</td>
                                                <td className="px-5 py-3">Sí</td>
                                                <td className="px-5 py-3">Depende del show</td>
                                            </tr>
                                            <tr className="border-t border-white/5">
                                                <td className="px-5 py-3 text-white font-medium">Precio medio en Madrid</td>
                                                <td className="px-5 py-3">450€ – 650€</td>
                                                <td className="px-5 py-3">600€ – 1.500€</td>
                                                <td className="px-5 py-3">300€ – 600€</td>
                                                <td className="px-5 py-3">800€ – 2.000€</td>
                                            </tr>
                                            <tr className="border-t border-white/5 bg-white/[0.02]">
                                                <td className="px-5 py-3 text-white font-medium">Recuerdo que genera</td>
                                                <td className="px-5 py-3 text-emerald-400">Muy alto ("¿cómo lo hizo?")</td>
                                                <td className="px-5 py-3">Medio (baile)</td>
                                                <td className="px-5 py-3">Alto (fotos)</td>
                                                <td className="px-5 py-3">Alto</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <p className="text-slate-300 text-xs font-light italic">
                                    Fuente: elaboración propia basada en +200 eventos realizados en la Comunidad de Madrid.
                                </p>
                            </div>

                            {/* Fincas y Zonas de Bodas en Madrid */}
                            <div className="space-y-6">
                                <h3 className="text-2xl md:text-3xl font-[Cinzel] text-white">Fincas y Espacios para Bodas en Madrid y la Sierra</h3>
                                <p className="text-slate-300 font-light text-base leading-relaxed text-justify">
                                    Cada finca y hotel tiene su propio ritmo y acústica. Por eso trabajo habitualmente coordinado con wedding planners, maîtres y responsables de finca en <strong className="text-white font-normal">Madrid capital</strong> (palacetes y hoteles del centro, Salamanca y El Pardo), el <strong className="text-white font-normal">noroeste de Madrid</strong> (<Link href="/mago-torrelodones" className="text-[#d4a853] hover:underline">Torrelodones</Link>, <Link href="/mago-las-rozas" className="text-[#d4a853] hover:underline">Las Rozas</Link>, <Link href="/mago-pozuelo" className="text-[#d4a853] hover:underline">Pozuelo</Link>, <Link href="/mago-majadahonda" className="text-[#d4a853] hover:underline">Majadahonda</Link>, <Link href="/mago-boadilla" className="text-[#d4a853] hover:underline">Boadilla</Link>) y las fincas de la <Link href="/mago-sierra-madrid" className="text-[#d4a853] hover:underline">Sierra de Madrid</Link> (<Link href="/mago-el-escorial" className="text-[#d4a853] hover:underline">El Escorial</Link>, <Link href="/mago-galapagar" className="text-[#d4a853] hover:underline">Galapagar</Link>, Guadarrama).
                                </p>
                                <p className="text-slate-300 font-light text-base leading-relaxed text-justify">
                                    Al ser <Link href="/mago-close-up-madrid" className="text-[#d4a853] hover:underline">magia de cerca itinerante</Link>, no necesito escenario ni megafonía que compita con la música del cóctel: me acerco a cada corrillo mientras disfrutáis de la sesión de fotos, y si contratáis cobertura completa, continúo mesa por mesa durante el banquete culminando con un efecto exclusivo para los novios.
                                </p>
                            </div>

                            {/* Por Qué Elegir a Ángel Ruiz */}
                            <div className="space-y-8">
                                <h3 className="text-2xl md:text-3xl font-[Cinzel] text-white">¿Por Qué Elegir a Ángel Ruiz como Mago para Tu Boda en Madrid?</h3>
                                <div className="bg-[#111111]/80 rounded-[2rem] p-10 border border-white/5">
                                    <ul className="space-y-4">
                                        {[
                                            'Más de 12 años especializado en bodas en Madrid y Sierra',
                                            `${reviewCount} reseñas de 5 estrellas verificadas en Google`,
                                            'Formado en la Escuela de Dani DaOrtiz (cartomagia de autor)',
                                            'Coordinación directa con wedding planners, catering y fincas',
                                            'Magia elegante, participativa y adaptada a todas las edades',
                                            'Seguro de responsabilidad civil y facturación oficial sin agencias'
                                        ].map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <span className="text-[#d4a853] mt-1">✦</span>
                                                <span className="text-slate-300 font-light text-base">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="flex flex-wrap gap-4">
                                    <Link href="/contratar-mago-madrid" className="inline-flex items-center text-[#d4a853] hover:underline text-sm font-medium gap-2">
                                        Tarifas y contratación directa →
                                    </Link>
                                    <Link href="/mago-sierra-madrid" className="inline-flex items-center text-[#d4a853] hover:underline text-sm font-light gap-2">
                                        Mago para bodas en la Sierra de Madrid →
                                    </Link>
                                    <Link href="/blog/cuanto-cuesta-mago-boda-madrid" className="inline-flex items-center text-[#d4a853] hover:underline text-sm font-light gap-2">
                                        ¿Cuánto cuesta un mago para bodas? →
                                    </Link>
                                    <Link href="/blog/timing-animacion-boda-madrid-coctel-banquete" className="inline-flex items-center text-[#d4a853] hover:underline text-sm font-light gap-2">
                                        Cómo encajar la magia en el timing →
                                    </Link>
                                    <Link href="/valoraciones" className="inline-flex items-center text-[#d4a853] hover:underline text-sm font-light gap-2">
                                        Ver todas las valoraciones →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </main>
        </NavFooterClient>
        </>
    );
}

