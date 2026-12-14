import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import PageViewTracker from '../components/PageViewTracker';

export const metadata = {
  metadataBase: new URL('https://angelruiz.world'),
  title: {
    default: 'Mago en Madrid: Magia de Cerca para Bodas y Empresas · Ángel Ruiz',
    template: '%s | Ángel Ruiz'
  },
  description: 'No es magia para niños: es asombro real a 20 cm de tus ojos para bodas exclusivas y eventos de empresa en Madrid. Trato directo sin agencias. Conoce a Ángel.',
  keywords: ['mago madrid', 'mago en madrid', 'contratar mago madrid', 'mago profesional madrid', 'ilusionista madrid', 'magia de cerca madrid', 'mago cenas empresa madrid', 'mago comuniones madrid', 'mago team building madrid', 'mago close-up madrid', 'Ángel Ruiz mago'],
  authors: [{ name: 'Ángel Ruiz | Mago e Ilusionista' }],
  creator: 'Ángel Ruiz | Mago e Ilusionista',
  publisher: 'Ángel Ruiz | Mago e Ilusionista',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.webp', type: 'image/webp', sizes: '192x192' }
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/icon.webp', sizes: '192x192', type: 'image/webp' }
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    title: 'Mago en Madrid: Magia de Cerca para Bodas y Empresas · Ángel Ruiz',
    description: 'No es magia para niños: es asombro real a 20 cm de tus ojos para bodas exclusivas y eventos de empresa en Madrid. Trato directo sin agencias.',
    siteName: 'Ángel Ruiz | Mago e Ilusionista',
    images: [{
      url: 'https://angelruiz.world/images/foto-bio.webp',
      width: 1200,
      height: 630,
      alt: 'Ángel Ruiz Ilusionista Profesional en plena actuación'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mago en Madrid: Magia de Cerca para Bodas y Empresas · Ángel Ruiz',
    description: 'No es magia para niños: es asombro real a 20 cm de tus ojos para bodas exclusivas y eventos de empresa en Madrid. Trato directo sin agencias.',
    images: ['https://angelruiz.world/images/foto-bio.webp'],
    site: '@angellruuizz',
    creator: '@angellruuizz',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'ES-MD',
    'geo.placename': 'Madrid',
    'geo.position': '40.5765;-3.9298',
    'ICBM': '40.5765, -3.9298',
  },
};

export const viewport = {
    themeColor: '#020617',
};


import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollToTop from '@/components/ScrollToTop';
import AnalyticsLoader from '@/components/AnalyticsLoader';
import CookieBanner from '@/components/CookieBanner';

import { Cinzel, Cormorant_Garamond, Outfit } from 'next/font/google';
import localFont from 'next/font/local';

const cinzel = Cinzel({ 
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-cinzel',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-cormorant',
  display: 'swap',
  preload: false,
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-outfit',
  display: 'swap',
});

const biroScript = localFont({
  src: '../public/fonts/biro-script-plus.woff2',
  variable: '--font-biro-script',
  display: 'swap',
});

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["EntertainmentBusiness", "ProfessionalService"],
      "@id": "https://angelruiz.world/#organization",
      "founder": { "@id": "https://angelruiz.world/#person" },
      "name": "Ángel Ruiz Mago e Ilusionista",
      "alternateName": [
        "Ángel Ruiz | Mago para Bodas y Empresas en Madrid",
        "Ángel Ruiz | Mago e Ilusionista",
        "Ángel Ruiz Mago",
        "Ángel Ruiz Ilusionista",
        "Angel Ruiz World",
        "Mago Ángel Ruiz Madrid"
      ],
      "url": "https://angelruiz.world",
      "logo": "https://angelruiz.world/images/logo-pequeno.webp",
      "image": "https://angelruiz.world/images/foto-bio.webp",
      "telephone": "+34648055636",
      "email": "info@angelruiz.world",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+34648055636",
          "contactType": "customer service",
          "areaServed": "ES",
          "availableLanguage": ["Spanish", "English"]
        }
      ],
      "priceRange": "300€ - 750€",
      "currenciesAccepted": "EUR",
      "paymentAccepted": "Cash, Credit Card, Bank Transfer, Bizum",
      "hasMap": "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Calle Real",
        "addressLocality": "Torrelodones",
        "postalCode": "28250",
        "addressRegion": "Comunidad de Madrid",
        "addressCountry": "ES"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 40.5765,
        "longitude": -3.9298
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "09:00",
          "closes": "22:00"
        }
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Madrid",
          "sameAs": "https://www.wikidata.org/wiki/Q2807"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Comunidad de Madrid",
          "sameAs": "https://www.wikidata.org/wiki/Q5756"
        },
        { "@type": "City", "name": "Torrelodones", "sameAs": "https://www.wikidata.org/wiki/Q132247" },
        { "@type": "City", "name": "Las Rozas de Madrid", "sameAs": "https://www.wikidata.org/wiki/Q749449" },
        { "@type": "City", "name": "Majadahonda", "sameAs": "https://www.wikidata.org/wiki/Q687353" },
        { "@type": "City", "name": "Pozuelo de Alarcón", "sameAs": "https://www.wikidata.org/wiki/Q641743" },
        { "@type": "City", "name": "Boadilla del Monte", "sameAs": "https://www.wikidata.org/wiki/Q834244" },
        { "@type": "City", "name": "Alcobendas", "sameAs": "https://www.wikidata.org/wiki/Q487679" },
        { "@type": "City", "name": "Collado Villalba", "sameAs": "https://www.wikidata.org/wiki/Q838384" },
        { "@type": "City", "name": "Galapagar", "sameAs": "https://www.wikidata.org/wiki/Q1641527" },
        { "@type": "City", "name": "San Lorenzo de El Escorial", "sameAs": "https://www.wikidata.org/wiki/Q371756" },
        { "@type": "City", "name": "Alcorcón", "sameAs": "https://www.wikidata.org/wiki/Q10317" },
        { "@type": "City", "name": "Leganés", "sameAs": "https://www.wikidata.org/wiki/Q492728" },
        { "@type": "City", "name": "Getafe", "sameAs": "https://www.wikidata.org/wiki/Q8389" },
        { "@type": "City", "name": "Móstoles", "sameAs": "https://www.wikidata.org/wiki/Q187826" }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Catálogo de Espectáculos y Servicios de Magia",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Mago para Bodas en Madrid (Cóctel y Banquete)",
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
              "name": "Mago para Eventos de Empresa y Cenas Corporativas",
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
              "name": "Mago Conferenciante y Keynote Speaker Corporativo",
              "url": "https://angelruiz.world/empresas/mago-conferenciante-madrid"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Magia para Fiestas Privadas, Cumpleaños y Celebraciones",
              "url": "https://angelruiz.world/particulares/eventos"
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "minPrice": 300,
              "priceCurrency": "EUR"
            }
          }
        ]
      },
      "sameAs": [
        "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
        "https://www.instagram.com/angellruuiz",
        "https://www.tiktok.com/@angellruuiz",
        "https://www.youtube.com/@angellruuiz",
        "https://twitter.com/angellruuizz"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://angelruiz.world/#website",
      "url": "https://angelruiz.world",
      "name": "Ángel Ruiz Mago e Ilusionista",
      "description": "Web oficial de Ángel Ruiz, mago profesional en Madrid para bodas, empresas y eventos privados.",
      "inLanguage": "es",
      "publisher": { "@id": "https://angelruiz.world/#organization" },
      "creator": {
        "@type": "Organization",
        "name": "TuWebClara",
        "url": "https://tuwebclara.com"
      }
    },
    {
      "@type": "Person",
      "@id": "https://angelruiz.world/#person",
      "name": "Ángel Ruiz",
      "jobTitle": "Mago e ilusionista profesional",
      "url": "https://angelruiz.world/sobre-mi",
      "image": "https://angelruiz.world/images/foto-bio.webp",
      "telephone": "+34648055636",
      "email": "info@angelruiz.world",
      "worksFor": { "@id": "https://angelruiz.world/#organization" },
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "Escuela de Magia de Dani DaOrtiz",
        "url": "https://gkaps.com"
      },
      "knowsAbout": [
        "Magia de cerca",
        "Close-up Magic",
        "Cartomagia de autor",
        "Mentalismo e ilusionismo psicológico",
        "Magia para bodas",
        "Magia corporativa",
        "Mago conferenciante",
        "Team building con magia"
      ],
      "sameAs": [
        "https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D",
        "https://www.instagram.com/angellruuiz",
        "https://www.tiktok.com/@angellruuiz",
        "https://www.youtube.com/@angellruuiz",
        "https://twitter.com/angellruuizz"
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://angelruiz.world/#site-navigation",
      "name": "Navegación Principal de Ángel Ruiz World",
      "itemListElement": [
        {
          "@type": "SiteNavigationElement",
          "position": 1,
          "name": "Mago para Bodas en Madrid",
          "description": "Magia de cerca en cóctel y banquete para bodas y fincas en Madrid",
          "url": "https://angelruiz.world/particulares/bodas"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 2,
          "name": "Mago para Empresas y Cenas Corporativas",
          "description": "Ilusionismo corporativo para cenas de empresa, team building y eventos",
          "url": "https://angelruiz.world/empresas"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 3,
          "name": "Tarifas y Formatos 2026",
          "description": "Precios directos sin agencias intermediarias para contratar mago en Madrid",
          "url": "https://angelruiz.world/contratar-mago-madrid"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 4,
          "name": "Magia de Cerca Close-Up",
          "description": "Especialización en cartomagia de autor a escasos centímetros del espectador",
          "url": "https://angelruiz.world/mago-close-up-madrid"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 5,
          "name": "Sobre Ángel Ruiz",
          "description": "Biografía, trayectoria de +10 años y formación en la Escuela DaOrtiz",
          "url": "https://angelruiz.world/sobre-mi"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 6,
          "name": "Blog y Guías de Magia",
          "description": "Artículos y consejos para organizar eventos con magia en Madrid",
          "url": "https://angelruiz.world/blog"
        }
      ]
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${cinzel.variable} ${cormorant.variable} ${outfit.variable} ${biroScript.variable}`}>
      <head>
        <link rel="preconnect" href="https://va.vercel-scripts.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com" />
        <link rel="alternate" type="application/rss+xml" title="Ángel Ruiz | Blog de Magia y Eventos" href="/feed.xml" />
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLM Content" />
        <link rel="alternate" type="text/markdown" href="/llms-full.txt" title="Full LLM Knowledge Base" />
        <link rel="help" href="/llms.txt" />
        <link rel="author" href="/sobre-mi" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
        <script defer src="https://tuwebclara.com/t.js" data-client="angelruiz" />
      </head>
      <body className="antialiased min-h-screen selection:bg-amber-500/30 selection:text-amber-200 font-sans">

        {children}
        <WhatsAppButton />
        <Analytics />
        <AnalyticsLoader />
        <CookieBanner />
        <PageViewTracker />
        <ScrollToTop />
      </body>
    </html>
  );
}

