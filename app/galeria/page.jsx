import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import NavFooterClient from '@/components/NavFooterClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import GalleryGrid from '@/components/GalleryGrid';
import galleryBlurs from '@/public/images/gallery-blurs.json';

const MagicCursor = dynamic(() => import('@/components/VisualEffects').then(mod => mod.MagicCursor), { ssr: false });
const ParticleBackground = dynamic(() => import('@/components/VisualEffects').then(mod => mod.ParticleBackground), { ssr: false });

export const metadata = {
    title: { absolute: 'Galería | Magia en Eventos y Bodas · Ángel Ruiz' },
    description: 'Fotos reales de actuaciones de Ángel Ruiz como mago en Madrid. Eventos corporativos, bodas exclusivas y magia close-up. +10 años de experiencia.',
    keywords: ['fotos mago madrid', 'galeria mago madrid', 'imagenes magia madrid', 'mago eventos madrid fotos'],
    alternates: {
        canonical: 'https://angelruiz.world/galeria',
    },
    openGraph: {
        url: 'https://angelruiz.world/galeria',
        title: 'Galería de Eventos Reales | Fotos de Magia en Madrid · Ángel Ruiz',
        description: 'Fotos reales de actuaciones de Ángel Ruiz como mago en Madrid. Eventos corporativos, bodas exclusivas y magia close-up.',
        images: [{ url: '/images/evento-angel-ruiz-magia.webp', width: 1200, height: 630 }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Galería de Eventos Reales | Fotos de Magia en Madrid',
        description: 'Fotos reales de actuaciones de Ángel Ruiz como mago en Madrid.',
        images: ['/images/evento-angel-ruiz-magia.webp'],
    },
};

const images = [
    // Bodas (6)
    {
        src: "/images/mago-bodas-cocktail-exterior-madrid.webp",
        alt: "Ángel Ruiz compartiendo risas y asombro con invitadas durante un cóctel de boda en exteriores",
        category: "bodas",
        categoryLabel: "Bodas",
        caption: "Cóctel al aire libre: rompiendo el hielo entre grupos de amigos y familiares antes del banquete."
    },
    {
        src: "/images/ilusionista-cocktail-jardin-madrid.webp",
        alt: "Magia de cerca en cóctel de jardín en Madrid con Ángel Ruiz entregando una carta a una asistente",
        category: "bodas",
        categoryLabel: "Bodas",
        caption: "Efectos participativos en jardín donde cada invitado forma parte directa de la ilusión."
    },
    {
        src: "/images/magia-de-cerca-reacciones-invitados-coctel-madrid.webp",
        alt: "Invitados asombrados y sonrientes mientras la magia de cerca ocurre en la palma de su mano",
        category: "bodas",
        categoryLabel: "Bodas",
        caption: "Reacciones espontáneas a pocos centímetros cuando el efecto ocurre en las manos del invitado."
    },
    {
        src: "/images/mago-para-bodas-en-madrid.webp",
        alt: "Detalle de un efecto de magia especial durante una boda en Madrid",
        category: "bodas",
        categoryLabel: "Bodas",
        caption: "Momentos íntimos pensados para que los novios y sus invitados compartan un recuerdo único."
    },
    {
        src: "/images/mago-coctel-eventos-privados-madrid-angel-ruiz.webp",
        alt: "Ángel Ruiz dinamizando un cóctel con magia de cerca para invitados en Madrid",
        category: "bodas",
        categoryLabel: "Bodas",
        caption: "Magia itinerante durante el cóctel de bienvenida para unir a familiares y amigos."
    },
    {
        src: "/images/magia-al-aire-libre-eventos-madrid.webp",
        alt: "Espectáculo de magia en vivo al aire libre para invitados en una finca de Madrid",
        category: "bodas",
        categoryLabel: "Bodas",
        caption: "Celebraciones al aire libre en fincas de Madrid con ritmo ágil y participativo."
    },
    // Empresas (6)
    {
        src: "/images/evento-angel-ruiz-magia.webp",
        alt: "El ilusionista Ángel Ruiz realizando un espectáculo de magia corporativa para empresas en Madrid",
        category: "empresas",
        categoryLabel: "Empresas",
        caption: "Dinamización en eventos corporativos para conectar equipos y clientes de forma natural."
    },
    {
        src: "/images/angel-ruiz-mago-corporativo.webp",
        alt: "El mago Ángel Ruiz interactuando de cerca con asistentes en un evento corporativo",
        category: "empresas",
        categoryLabel: "Empresas",
        caption: "Magia itinerante en cócteles de empresa y networking sin necesidad de montaje técnico."
    },
    {
        src: "/images/reacciones-magia-empresas.webp",
        alt: "Caras de asombro y aplausos durante un espectáculo de magia para empresas",
        category: "empresas",
        categoryLabel: "Empresas",
        caption: "Complicidad y risas en cenas de empresa y convenciones en Madrid."
    },
    {
        src: "/images/mago-para-empresas-en-madrid.webp",
        alt: "Ángel Ruiz amenizando una convención con magia para empresas en Madrid",
        category: "empresas",
        categoryLabel: "Empresas",
        position: "object-[center_25%]",
        caption: "Intervenciones adaptadas a lanzamientos de marca, galas y encuentros directivos."
    },
    {
        src: "/images/magia-cocktail-empresa-madrid.webp",
        alt: "Ángel Ruiz realizando magia de cóctel entre los invitados de una empresa en Madrid",
        category: "empresas",
        categoryLabel: "Empresas",
        caption: "Rompiendo el hielo entre departamentos y clientes durante el cóctel corporativo."
    },
    {
        src: "/images/mago-eventos-corporativos-risas-madrid.webp",
        alt: "Complicidad y carcajadas de un asistente ante un juego de cartas en un evento de empresa",
        category: "empresas",
        categoryLabel: "Empresas",
        caption: "Humor cercano e interacción directa que convierte una cena de empresa en un recuerdo compartido."
    },
    // Magia de cerca (6)
    {
        src: "/images/cartomagia-close-up-reina-corazones-angel-ruiz.webp",
        alt: "Primer plano de cartomagia con la Reina de Corazones por Ángel Ruiz en Madrid",
        category: "closeup",
        categoryLabel: "Magia de cerca",
        caption: "Cartomagia directa y visual, sin pantallas ni distancia entre el público y las cartas."
    },
    {
        src: "/images/ilusionista-madrid-magia-interactiva-asombro-evento.webp",
        alt: "Espectador atónito cubriéndose la boca de asombro durante un efecto de magia de cerca interactivo",
        category: "closeup",
        categoryLabel: "Magia de cerca",
        caption: "El instante exacto en el que lo imposible sucede ante los ojos del espectador."
    },
    {
        src: "/images/risas-reacciones-magia-restaurante-madrid.webp",
        alt: "Risas y reacciones espontáneas de comensales durante un espectáculo de magia de mesa en Madrid",
        category: "closeup",
        categoryLabel: "Magia de cerca",
        caption: "Magia de sobremesa y restaurante: humor cercano y asombro alrededor de la mesa."
    },
    {
        src: "/images/sesion-cartomagia-teatro-angel-ruiz.webp",
        alt: "Ángel Ruiz en la mesa de magia de cerca teatral en directo con espectadores",
        category: "closeup",
        categoryLabel: "Magia de cerca",
        caption: "Sesión de magia de cerca en sala, con el público rodeando el tapete a escasos centímetros."
    },
    {
        src: "/images/cartomagia-angel-ruiz.webp",
        alt: "Espectadora firmando una carta durante una experiencia de cartomagia de cerca",
        category: "closeup",
        categoryLabel: "Magia de cerca",
        caption: "Tu propia carta firmada como protagonista de un efecto imposible."
    },
    {
        src: "/images/mago-cartomagia-interactiva-publico-madrid.webp",
        alt: "Ángel Ruiz extendiendo la baraja de cartas a los asistentes en una sesión de magia de cerca",
        category: "closeup",
        categoryLabel: "Magia de cerca",
        caption: "El público elige, mezcla y sostiene las cartas en todo momento."
    }
];

export default function GaleriaPage() {
    const imagesWithBlurs = images.map(img => ({
        ...img,
        blurDataURL: galleryBlurs[img.src] || undefined
    }));

    return (
        <>
            <script 
                type="application/ld+json" 
                dangerouslySetInnerHTML={{ __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    "itemListElement": [
                        { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://angelruiz.world" },
                        { "@type": "ListItem", "position": 2, "name": "Galería", "item": "https://angelruiz.world/galeria" }
                    ]
                }) }} 
            />
            <NavFooterClient>
            <MagicCursor />
            <ParticleBackground />

            <main id="main-content" className="pt-24 pb-safe-bottom md:pb-16 px-4 md:px-6 max-w-7xl mx-auto relative z-10">
                <Breadcrumbs />
                
                <div className="text-center mb-12 md:mb-16">
                    <p className="text-[#d4a853] uppercase tracking-widest text-xs font-bold mb-2">Portfolio Visual</p>
                    <h1 className="text-3xl md:text-6xl font-[Cinzel] text-white mb-6 uppercase tracking-wider">
                        Galería de <span className="text-[#d4a853]">Asombro</span>
                    </h1>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#d4a853] to-transparent mx-auto rounded-full mb-8"></div>
                    <p className="text-slate-300 max-w-2xl mx-auto text-sm md:text-base leading-relaxed font-accent">
                        Una selección de momentos capturados en mis últimos eventos. 
                        Una selección de 18 momentos reales en bodas, eventos de empresa y sesiones de magia de cerca.
                    </p>
                </div>

                {/* Pinterest-style Mosaic Layout - Always 2 columns on mobile now */}
                <GalleryGrid images={imagesWithBlurs} />

                <section className="mt-20 md:mt-24 text-center">
                    <h2 className="text-xl md:text-2xl font-[Cinzel] text-white mb-8 uppercase tracking-widest">¿Quieres que tu evento sea el próximo?</h2>
                    <Link 
                        href="/#presupuesto-form" 
                        className="btn-glass inline-block"
                    >
                        Solicitar Disponibilidad
                    </Link>
                </section>
            </main>
        </NavFooterClient>
        </>
    );
}
