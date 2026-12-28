/** @type {import('next').NextConfig} */
const nextConfig = {
    compress: true,
    reactStrictMode: true,
    experimental: {
        optimizePackageImports: ['lucide-react', 'framer-motion'],
    },
    images: {
        unoptimized: false,
        formats: ['image/avif', 'image/webp'],
        deviceSizes: [640, 750, 828, 1080, 1200, 1920],
        imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
        minimumCacheTTL: 31536000,
    },
    async rewrites() {
        return [
            {
                source: '/marinagodar',
                destination: '/marinagodar/index.html',
            },
            {
                source: '/multiplicar-galeria',
                destination: '/multiplicar-galeria/index.html',
            },
            {
                source: '/multiplicar-galeria/',
                destination: '/multiplicar-galeria/index.html',
            },
            {
                source: '/butrero',
                destination: '/butrero/index.html',
            },
            {
                source: '/butrero/',
                destination: '/butrero/index.html',
            },

        ];
    },
    async redirects() {
        return [
            {
                source: '/particulares',
                destination: '/particulares/bodas',
                permanent: true,
            },
            {
                source: '/particulares/',
                destination: '/particulares/bodas',
                permanent: true,
            },
            {
                source: '/mago-boadilla-del-monte',
                destination: '/mago-boadilla',
                permanent: true,
            },
            {
                source: '/particulares/boda',
                destination: '/particulares/bodas',
                permanent: true,
            },
            {
                source: '/blog/mago-comuniones-madrid',
                destination: '/particulares/comuniones',
                permanent: true,
            },
            {
                source: '/blog/team-building-magia-madrid',
                destination: '/empresas/mago-team-building-madrid',
                permanent: true,
            },
            {
                source: '/blog/cenas-empresa-originales-madrid',
                destination: '/blog/cenas-empresa-originales-madrid-ideas-magia',
                permanent: true,
            },
            {
                source: '/blog/magia-corporativa-madrid',
                destination: '/empresas',
                permanent: true,
            },
            // Consolidación de canibalización: redirigir posts duplicados a las landings comerciales principales
            {
                source: '/blog/mago-conferenciante-empresas-madrid',
                destination: '/empresas/mago-conferenciante-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-restaurantes-madrid',
                destination: '/empresas/mago-para-restaurantes-madrid',
                permanent: true,
            },
            {
                source: '/blog/clases-de-magia-madrid-particulares-empresas',
                destination: '/clases',
                permanent: true,
            },
            {
                source: '/blog/mago-despedidas-soltera-madrid',
                destination: '/particulares/despedidas-soltera-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-bodas-madrid-entretenimiento',
                destination: '/particulares/bodas',
                permanent: true,
            },
            {
                source: '/blog/mago-para-bodas-madrid-faq',
                destination: '/particulares/bodas',
                permanent: true,
            },
            {
                source: '/blog/mago-para-bodas-en-fincas-sierra-de-madrid',
                destination: '/mago-sierra-madrid',
                permanent: true,
            },
            {
                source: '/blog/magia-bodas-sierra-madrid-fincas-coctel',
                destination: '/mago-sierra-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-casas-rurales-fincas-sierra-madrid-escapadas',
                destination: '/mago-sierra-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-fiestas-fincas-chalets-sierra-madrid',
                destination: '/mago-sierra-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-eventos-empresa-madrid-guia',
                destination: '/empresas',
                permanent: true,
            },
            {
                source: '/blog/mejor-mago-empresas-madrid',
                destination: '/empresas',
                permanent: true,
            },
            {
                source: '/blog/mago-fiestas-navidad-cenas-madrid',
                destination: '/empresas/mago-cenas-empresa-madrid',
                permanent: true,
            },
            {
                source: '/blog/espectaculo-animacion-cenas-navidad-empresas-madrid',
                destination: '/empresas/mago-cenas-empresa-madrid',
                permanent: true,
            },
            {
                source: '/blog/cenas-empresa-pequenas-madrid-animacion-magia',
                destination: '/empresas/mago-cenas-empresa-madrid',
                permanent: true,
            },
            {
                source: '/blog/restaurantes-para-cenas-de-empresa-madrid-con-espectaculo',
                destination: '/empresas/mago-cenas-empresa-madrid',
                permanent: true,
            },
            {
                source: '/blog/guia-contratar-mago-madrid-2026',
                destination: '/contratar-mago-madrid',
                permanent: true,
            },
            {
                source: '/blog/guia-contratar-ilusionista-madrid-consejos-errores',
                destination: '/contratar-mago-madrid',
                permanent: true,
            },
            {
                source: '/blog/animacion-comuniones-madrid-2027-guia-precios',
                destination: '/particulares/comuniones',
                permanent: true,
            },
            {
                source: '/blog/mago-comuniones-madrid-guia',
                destination: '/particulares/comuniones',
                permanent: true,
            },
            {
                source: '/blog/magia-de-cerca-madrid-eventos-bodas',
                destination: '/mago-close-up-madrid',
                permanent: true,
            },
            // Poda SEO Dic 2026: redirecciones 301 estrictas 1:1 (el resto de posts dados de baja devuelven 410 Gone en middleware)
            {
                source: '/blog/team-building-madrid-actividades-empresas',
                destination: '/empresas/mago-team-building-madrid',
                permanent: true,
            },
            {
                source: '/blog/como-organizar-cena-navidad-empresa-madrid-guia',
                destination: '/empresas/mago-cenas-empresa-madrid',
                permanent: true,
            },
            {
                source: '/blog/ideas-cenas-empresa-madrid-originales',
                destination: '/blog/cenas-empresa-originales-madrid-ideas-magia',
                permanent: true,
            },
            {
                source: '/blog/mago-para-stands-ferias-ifema-madrid',
                destination: '/empresas/mago-ferias-congresos-madrid',
                permanent: true,
            },
            {
                source: '/blog/coctel-fin-de-ano-empresa-madrid-ideas-animacion',
                destination: '/empresas/mago-cenas-empresa-madrid',
                permanent: true,
            },
            {
                source: '/blog/dinamizacion-coctel-copa-navidad-oficina-madrid',
                destination: '/empresas/mago-cenas-empresa-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-fiesta-fin-de-ano-nochevieja-madrid',
                destination: '/empresas/mago-cenas-empresa-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-mentalista-madrid-eventos-corporativos',
                destination: '/blog/diferencias-mago-mentalista-que-contratar',
                permanent: true,
            },
            {
                source: '/blog/magia-de-cerca-vs-escenario',
                destination: '/mago-close-up-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-congresos-medicos-convenciones-madrid',
                destination: '/empresas/mago-ferias-congresos-madrid',
                permanent: true,
            },
            {
                source: '/blog/mentalismo-captar-leads-ferias-ifema-madrid',
                destination: '/empresas/mago-ferias-congresos-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-cumpleanos-40-anos-madrid-ideas',
                destination: '/particulares/fiestas-cumpleanos-madrid',
                permanent: true,
            },
            {
                source: '/blog/mago-para-cumpleanos-60-anos-madrid-fiestas-familiares',
                destination: '/particulares/fiestas-cumpleanos-madrid',
                permanent: true,
            },
            {
                source: '/blog/requisitos-tecnicos-espacio-mago-boda-evento-madrid',
                destination: '/contratar-mago-madrid',
                permanent: true,
            },
        ];
    },
    async headers() {
        return [
            {
                source: '/(llms.txt|llms-full.txt|ai.txt)',
                headers: [
                    {
                        key: 'X-Robots-Tag',
                        value: 'noindex, nofollow',
                    },
                ],
            },
            {
                source: '/(marinagodar|butrero|multiplicar-galeria)(.*)',
                headers: [
                    {
                        key: 'X-Robots-Tag',
                        value: 'noindex, nofollow',
                    },
                ],
            },
            {
                source: '/(.*)',
                headers: [
                    {
                        key: 'X-Content-Type-Options',
                        value: 'nosniff',
                    },
                    {
                        key: 'X-Frame-Options',
                        value: 'DENY',
                    },
                    {
                        key: 'X-XSS-Protection',
                        value: '1; mode=block',
                    },
                    {
                        key: 'Referrer-Policy',
                        value: 'strict-origin-when-cross-origin',
                    },
                    {
                        key: 'Permissions-Policy',
                        value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
                    },
                    // Solo HSTS en producción para evitar que Chrome/Puppeteer fuerce HTTPS en localhost
                    ...(process.env.NODE_ENV === 'production' ? [{
                        key: 'Strict-Transport-Security',
                        value: 'max-age=63072000; includeSubDomains; preload',
                    }] : []),
                    {
                        key: 'X-DNS-Prefetch-Control',
                        value: 'on',
                    },
                ],
            },
            {
                source: '/images/(.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
            {
                source: '/(fonts|videos)/(.*)',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
        ];
    },
};

module.exports = nextConfig;
