import React from 'react';
import Image from 'next/image';
import galleryBlurs from '@/public/images/gallery-blurs.json';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import NavFooterClient from '@/components/NavFooterClient';
import FAQItem from '@/components/FAQItem';
import CorporateLogosBar from '@/components/CorporateLogosBar';

const MagicCursor = dynamic(() => import('@/components/VisualEffects').then(mod => mod.MagicCursor), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/VisualEffects').then(mod => mod.ParticleBackground), { ssr: false });
const CorporateInlineForm = dynamic(() => import('@/components/CorporateInlineForm'), { ssr: false });

export const metadata = {
  title: { absolute: 'Mago para Restaurantes en Madrid | Table Hopping en Sala' },
  description: 'Mago profesional para restaurantes en Madrid: magia de cerca mesa a mesa (table hopping) para cenas de grupo, cumpleaños y noches temáticas. Solicita demo.',
  keywords: ['mago para restaurantes madrid', 'mago para restaurantes', 'magia en restaurantes madrid', 'magia en mesas', 'table hopping madrid', 'animacion restaurantes madrid', 'ilusionista restaurantes', 'mago eventos hosteleria'],
  alternates: {
    canonical: 'https://angelruiz.world/empresas/mago-para-restaurantes-madrid',
  },
  openGraph: {
    title: 'Mago para Restaurantes en Madrid | Table Hopping en Sala',
    description: 'Mago profesional para restaurantes en Madrid: magia de cerca mesa a mesa (table hopping) para cenas de grupo, cumpleaños y noches temáticas. Solicita demo.',
    url: 'https://angelruiz.world/empresas/mago-para-restaurantes-madrid',
    siteName: 'Ángel Ruiz | Mago e Ilusionista',
    images: [
      {
        url: 'https://angelruiz.world/images/evento-angel-ruiz-magia.webp',
        width: 1200,
        height: 630,
        alt: 'Mago para Restaurantes en Madrid',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mago para Restaurantes en Madrid | Table Hopping en Sala',
    description: 'Magia de cerca mesa a mesa para restaurantes y reservados en Madrid. Solicita una demo en tu local.',
    images: ['https://angelruiz.world/images/evento-angel-ruiz-magia.webp'],
  },
};

const faqs = [
  { name: '¿Qué es el Table Hopping o Magia de Cerca en restaurantes?', acceptedAnswer: { text: 'Es un formato de magia itinerante donde el ilusionista se acerca de mesa en mesa para realizar pequeños shows de 5-10 minutos, amenizando las esperas y sorprendiendo a los comensales.' } },
  { name: '¿Interfiere la magia con el servicio de los camareros?', acceptedAnswer: { text: 'En absoluto. Como mago profesional con años de experiencia en hostelería, sé cuándo acercarme a la mesa y cuándo retirarme para asegurar que los platos se sirven a la temperatura perfecta sin interrumpir al personal.' } },
  { name: '¿Cómo beneficia a mi restaurante contratar un mago?', acceptedAnswer: { text: 'Aumenta el ticket medio, reduce la percepción del tiempo de espera entre platos, incrementa las propinas y genera reseñas positivas en Google y TripAdvisor debido a la experiencia única.' } },
  { name: '¿Se requiere un espacio o preparación especial?', acceptedAnswer: { text: 'No. El Table Hopping no necesita escenario ni equipos de sonido. Toda la magia ocurre directamente en las manos de los clientes y con objetos cotidianos o de pequeño tamaño.' } },
  { name: '¿Es un servicio puntual o puede ser regular?', acceptedAnswer: { text: 'Puede ser ambas cosas. Muchos restaurantes me contratan como evento puntual para San Valentín o Navidad, pero los mejores resultados de fidelización se obtienen al incluir el servicio un día fijo a la semana o al mes.' } }
];

const schemaJson = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://angelruiz.world/#organization",
      "name": "Ángel Ruiz Mago e Ilusionista",
      "url": "https://angelruiz.world",
      "telephone": "+34648055636",
      "hasMap": "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
      "sameAs": [
        "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
        "https://www.instagram.com/angellruuiz",
        "https://www.tiktok.com/@angellruuiz",
        "https://www.youtube.com/@angellruuiz"
      ],
      "priceRange": "€€€",
      "address": { "@type": "PostalAddress", "addressLocality": "Madrid", "addressRegion": "Comunidad de Madrid", "addressCountry": "ES" }
    },
    {
      "@type": "Service",
      "name": "Mago para Restaurantes y Locales en Madrid",
      "provider": {
        "@type": "Person",
        "@id": "https://angelruiz.world/#person",
        "name": "Ángel Ruiz",
        "url": "https://angelruiz.world/sobre-mi"
      },
      "areaServed": "Comunidad de Madrid",
      "description": "Magia de cerca itinerante de mesa en mesa (Table Hopping) para restaurantes, hoteles y locales de ocio en Madrid.",
      "serviceType": "Restaurant Entertainment Service",
      "url": "https://angelruiz.world/empresas/mago-para-restaurantes-madrid"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
        { "@type": "ListItem", "position": 2, "name": "Empresas", "item": "https://angelruiz.world/empresas" },
        { "@type": "ListItem", "position": 3, "name": "Restaurantes", "item": "https://angelruiz.world/empresas/mago-para-restaurantes-madrid" }
      ]
    }
  ]
};

export default function Page() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }} />
    <NavFooterClient>
      <MagicCursor />
    <div className="min-h-screen bg-surface-0 text-slate-300 font-sans selection:bg-amber-500/30">
      
      {/* HEADER LUXURY B2B */}
      <header className="relative pt-32 pb-20 border-b border-white/10 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-slate-950 to-slate-950"></div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6 text-amber-400 text-xs uppercase tracking-widest font-semibold">
                <span>✦</span>
                <span>Magia de Mesa & Residencias en Madrid</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-[Cinzel] font-bold text-white tracking-wide mb-6 uppercase">
                Mago para Restaurantes en Madrid
              </h1>
              <p className="text-lg md:text-xl text-slate-300 max-w-2xl font-light leading-relaxed">
                Eleva la experiencia gastronómica de tus comensales con <span className="text-amber-400 font-medium">magia de cerca íntima y elegante mesa a mesa</span>. Fidelización, reseñas positivas y diferenciación hostelera premium.
              </p>

              {/* ACCIÓN DIRECTA ABOVE-THE-FOLD */}
              <div className="mt-8 flex flex-wrap gap-4 items-center">
                <a
                  href="#solicitar-propuesta"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-amber-500 text-slate-950 font-bold rounded-full uppercase tracking-wider text-xs hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95"
                >
                  Solicitar Demo en tu Local
                </a>
                <a
                  href="https://wa.me/34648055636?text=Hola%20%C3%81ngel%2C%20tengo%20un%20restaurante%20en%20Madrid%20y%20me%20gustar%C3%ADa%20ver%20c%C3%B3mo%20funciona%20la%20magia%20en%20mesas%20para%20cenas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900/90 text-white font-medium rounded-full text-xs border border-white/15 hover:border-amber-400/40 hover:bg-slate-800 transition-all"
                >
                  <span>WhatsApp Directo (&lt;1h)</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative group rounded-3xl overflow-hidden border border-amber-500/20 bg-slate-900/60 shadow-2xl shadow-black/80">
                <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src="/images/risas-reacciones-magia-restaurante-madrid.webp"
                    alt="Ángel Ruiz realizando magia de cerca en restaurante de Madrid"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    placeholder={galleryBlurs['risas-reacciones-magia-restaurante-madrid.webp'] ? 'blur' : 'empty'}
                    blurDataURL={galleryBlurs['risas-reacciones-magia-restaurante-madrid.webp']}
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Table Hopping & Residencias Hosteleras</span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/10">
                    <p className="text-white font-[Cinzel] font-semibold text-sm">Ángel Ruiz · Hostelería Selecta</p>
                    <p className="text-xs text-slate-300 mt-0.5">Magia de cerca discreta y respetuosa con el servicio y comensales</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CINTA DE CONFIANZA CORPORATIVA */}
      <CorporateLogosBar title="Marcas y grupos hosteleros que confían en el ilusionismo de Ángel Ruiz" />

      {/* DASHBOARD DE IMPACTO */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em]">Impacto en Sala</span>
            <h2 className="text-3xl font-[Cinzel] font-bold text-white uppercase tracking-wide mt-2">
              Valor y Fidelización para tu Local
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-slate-950/60 border border-white/10 backdrop-blur-xl hover:border-amber-400/50 transition-all duration-300">
              <div className="text-amber-400 text-xs uppercase tracking-widest font-semibold mb-3">Métrica 01</div>
              <div className="text-4xl md:text-5xl font-[Cinzel] font-bold text-white mb-2">+5★</div>
              <div className="text-amber-400/90 text-sm font-medium">Reseñas en Google & TripAdvisor</div>
              <p className="mt-3 text-xs text-slate-400 leading-relaxed font-light">Comensales encantados que comparten fotos y menciones espontáneas en redes y portales gastronómicos.</p>
            </div>
            <div className="p-8 rounded-3xl bg-slate-950/60 border border-white/10 backdrop-blur-xl hover:border-amber-400/50 transition-all duration-300">
              <div className="text-amber-400 text-xs uppercase tracking-widest font-semibold mb-3">Métrica 02</div>
              <div className="text-4xl md:text-5xl font-[Cinzel] font-bold text-white mb-2">x2</div>
              <div className="text-amber-400/90 text-sm font-medium">Fidelización y Repetición</div>
              <p className="mt-3 text-xs text-slate-400 leading-relaxed font-light">Los clientes reservan de nuevo y recomiendan el restaurante como una experiencia gastronómica completa.</p>
            </div>
            <div className="p-8 rounded-3xl bg-slate-950/60 border border-white/10 backdrop-blur-xl hover:border-amber-400/50 transition-all duration-300">
              <div className="text-amber-400 text-xs uppercase tracking-widest font-semibold mb-3">Métrica 03</div>
              <div className="text-4xl md:text-5xl font-[Cinzel] font-bold text-white mb-2">100%</div>
              <div className="text-amber-400/90 text-sm font-medium">Integración con el Servicio</div>
              <p className="mt-3 text-xs text-slate-400 leading-relaxed font-light">Timing perfecto con cocina y camareros para entretener tiempos de espera entre platos con delicadeza.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GALERÍA VISUAL: MAGIA EN RESTAURANTES */}
      <section className="py-20 border-b border-white/10 bg-slate-950/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em]">En Sala</span>
            <h2 className="text-3xl sm:text-4xl font-[Cinzel] font-bold text-white uppercase tracking-wide mt-2">
              Magia Íntima de Mesa en Mesa
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl mx-auto mt-3 font-light">
              La sobremesa perfecta. Efectos visuales elegantes que no interrumpen y que convierten una comida ordinaria en una velada excepcional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900/60 aspect-[16/10]">
              <Image
                src="/images/risas-reacciones-magia-restaurante-madrid.webp"
                alt="Comensales disfrutando de magia en restaurante en Madrid"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                placeholder={galleryBlurs['risas-reacciones-magia-restaurante-madrid.webp'] ? 'blur' : 'empty'}
                blurDataURL={galleryBlurs['risas-reacciones-magia-restaurante-madrid.webp']}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">Risas & Sorpresa</span>
                <p className="text-sm text-white font-medium">Reacciones genuinas entre platos</p>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900/60 aspect-[16/10]">
              <Image
                src="/images/cartomagia-angel-ruiz.webp"
                alt="Magia de cartas y manos limpias de mesa en mesa"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                placeholder={galleryBlurs['cartomagia-angel-ruiz.webp'] ? 'blur' : 'empty'}
                blurDataURL={galleryBlurs['cartomagia-angel-ruiz.webp']}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">Técnica Exquisita</span>
                <p className="text-sm text-white font-medium">Cartomagia y mentalismo a corta distancia</p>
              </div>
            </div>

            <div className="group relative rounded-2xl overflow-hidden border border-white/10 bg-slate-900/60 aspect-[16/10]">
              <Image
                src="/images/ilusionismo-coctel-elegante-madrid-angel-ruiz.webp"
                alt="Elegancia en salas de hostelería y terrazas gastronómicas"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                placeholder={galleryBlurs['ilusionismo-coctel-elegante-madrid-angel-ruiz.webp'] ? 'blur' : 'empty'}
                blurDataURL={galleryBlurs['ilusionismo-coctel-elegante-madrid-angel-ruiz.webp']}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400">Distinción Hostelería</span>
                <p className="text-sm text-white font-medium">Presencia impecable y savoir-faire</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LONG FORM SEO CONTENT */}
      <section className="py-20 border-b border-white/10 bg-slate-950/40">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-[Cinzel] font-bold text-white uppercase tracking-wide mb-8 border-l-4 border-amber-500 pl-4">
            Magia de Cerca para Restaurantes de Alta Gama
          </h2>
          <div className="space-y-6 text-sm md:text-base text-slate-300 leading-relaxed font-light">
            <p>
              En la vibrante escena hostelera de Madrid, ofrecer una excelente cocina es imprescindible, pero la experiencia global es lo que convierte a un comensal en cliente fiel. Nuestro servicio de <strong>Mago para Restaurantes y Locales</strong> aporta un toque de distinción y sorpresa inolvidable.
            </p>
            <p>
              Acercándonos a las mesas en los momentos idóneos con la máxima educación y discreción, creamos momentos mágicos a escasos centímetros de las manos de tus clientes.
            </p>
            
            <h3 className="text-2xl font-[Cinzel] font-bold text-white mt-10 mb-4 border-l-4 border-amber-500 pl-4">
              ¿Por Qué Incorporar Magia en tu Restaurante?
            </h3>
            <p>
              La magia de sobremesa complementa el servicio sin interrumpir conversaciones privadas. Cada intervención se personaliza al perfil de cada mesa: parejas, familias, grupos de amigos o cenas de negocios.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
              <div className="p-5 rounded-2xl bg-slate-950/60 border border-white/10">
                <span className="text-amber-400 text-base font-bold block mb-1">✦ Cero Tiempos Muertos</span>
                <p className="text-xs text-slate-400">Ameniza esperas de platos o sobremesas de forma sutil y elegante.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-950/60 border border-white/10">
                <span className="text-amber-400 text-base font-bold block mb-1">✦ Presencia en Redes</span>
                <p className="text-xs text-slate-400">Los clientes graban y comparten momentos únicos en Instagram y TikTok.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-950/60 border border-white/10">
                <span className="text-amber-400 text-base font-bold block mb-1">✦ Distinción y Marca</span>
                <p className="text-xs text-slate-400">Posiciona tu local en la memoria como un espacio donde ocurren cosas extraordinarias.</p>
              </div>
            </div>

            <h3 className="text-2xl font-[Cinzel] font-bold text-white mt-10 mb-4 border-l-4 border-amber-500 pl-4">
              Modalidades de Colaboración en Hostelería (Madrid y Sierra)
            </h3>
            <p>
              Adaptamos el servicio tanto a <strong>restaurantes que buscan programación recurrente</strong> (viernes, sábados o noches temáticas para diferenciar el turno de cenas) como a <strong>grupos y clientes particulares que reservan un salón privado</strong> para celebrar un <Link href="/particulares/fiestas-cumpleanos-madrid" className="text-amber-400 hover:underline">cumpleaños de adultos</Link> o una <Link href="/empresas/mago-cenas-empresa-madrid" className="text-amber-400 hover:underline">cena de empresa en Madrid</Link>.
            </p>
            <ul className="space-y-3 text-slate-300 list-disc pl-5">
              <li><strong className="text-white font-medium">Residencias de Table Hopping (Noches de Jueves a Sábado):</strong> Pases de 2 a 3 horas cubriendo todas las mesas del comedor o terraza con tarifa especial para hostelería recurrente.</li>
              <li><strong className="text-white font-medium">Reservados y Cenas Privadas en Restaurantes:</strong> Espectáculo íntimo de sobremesa o magia de cerca exclusiva para grupos de 10 a 60 comensales en restaurantes de Madrid Centro, Salamanca, Chamberí, Pozuelo o Torrelodones.</li>
              <li><strong className="text-white font-medium">Fechas Señaladas (San Valentín, Navidad, Nochevieja y Eventos VIP):</strong> Activaciones puntuales para llenar turnos de menor rotación o elevar el ticket medio de menús cerrados.</li>
            </ul>
            <p>
              Cada intervención respeta el protocolo del local: vestimenta acorde a la etiqueta del restaurante, volumen controlado sin invadir mesas vecinas y coordinación constante con el jefe de sala para no retrasar nunca un plato caliente.
            </p>
          </div>
        </div>
      </section>

      {/* METODOLOGÍA */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-amber-400 text-xs font-semibold uppercase tracking-[0.2em]">Paso a Paso</span>
            <h2 className="text-3xl font-[Cinzel] font-bold text-white uppercase tracking-wide mt-2">
              Metodología de Actuación en Sala
            </h2>
          </div>
          
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-slate-950/60 border border-white/10 backdrop-blur-xl flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-[Cinzel] font-bold text-amber-400">01</span>
                <div>
                  <h3 className="text-base font-bold text-white uppercase">Coordinación con Sala y Cocina</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Sincronización con el jefe de sala para respetar el ritmo de los pases culinarios.</p>
                </div>
              </div>
              <span className="text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full whitespace-nowrap">Planificación</span>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-white/10 backdrop-blur-xl flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-[Cinzel] font-bold text-amber-400">02</span>
                <div>
                  <h3 className="text-base font-bold text-white uppercase">Magia Mesa a Mesa</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Intervenciones breves (5-8 minutos por mesa) de alto impacto visual y tacto exquisito.</p>
                </div>
              </div>
              <span className="text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full whitespace-nowrap">Servicio</span>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/60 border border-white/10 backdrop-blur-xl flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-[Cinzel] font-bold text-amber-400">03</span>
                <div>
                  <h3 className="text-base font-bold text-white uppercase">Fidelización Directa</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Comensales asombrados que despiden la velada con ganas de volver y recomendar.</p>
                </div>
              </div>
              <span className="text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full whitespace-nowrap">Sobremesa</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-950/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-[Cinzel] font-bold text-white uppercase tracking-wide">
              Preguntas Frecuentes
            </h2>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem key={index} faq={faq} />
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section id="solicitar-propuesta" className="py-20 border-t border-white/10 relative overflow-hidden scroll-mt-10">
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-[Cinzel] font-bold text-white uppercase tracking-wide mb-4">
            Transforma la Experiencia de tus <span className="text-amber-400">Comensales</span>
          </h2>
          <p className="text-base text-slate-300 mb-8 max-w-xl mx-auto font-light">Solicita propuesta para noches temáticas, eventos especiales o residencias semanales en tu restaurante.</p>
          <div className="mb-10 text-left">
            <CorporateInlineForm title="Solicitar Propuesta para Restaurante o Local" subtitle="Dinamización y animación de mesas a medida" />
          </div>
        </div>
      </section>

    </div>
    </NavFooterClient>
    </>
  );
}
