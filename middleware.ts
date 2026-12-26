import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const GONE_BLOG_PATHS = new Set([
    '/blog/animacion-coctel-boda-madrid-ideas',
    '/blog/boda-tipo-coctel-madrid-animacion-magia',
    '/blog/como-sorprender-invitados-boda-coctel',
    '/blog/family-day-empresas-madrid-magia-familiar',
    '/blog/ideas-entretenimiento-fiestas-privadas-madrid',
    '/blog/ideas-originales-entretenimiento-bodas-madrid',
    '/blog/magia-banquete-sobremesa-boda-madrid',
    '/blog/mago-aniversario-empresa-madrid',
    '/blog/mago-bodas-2027-madrid-reserva-fechas',
    '/blog/mago-domicilio-cenas-privadas-madrid',
    '/blog/mago-en-casa-cenas-privadas-madrid-experiencia-vip',
    '/blog/mago-eventos-empresariales-con-asesoria-madrid',
    '/blog/mago-eventos-lujo-marcas-vip-madrid',
    '/blog/mago-fiesta-jubilacion-madrid',
    '/blog/mago-fiestas-privadas-la-moraleja-pozuelo-madrid',
    '/blog/mago-hoteles-rooftops-terrazas-madrid',
    '/blog/mago-inauguraciones-lanzamientos-producto-madrid',
    '/blog/mago-para-bodas-otono-invierno-madrid',
    '/blog/mago-para-fiestas-de-empresa-en-fincas-madrid',
    '/blog/regalo-original-experiencia-magia-madrid',
    '/blog/sorprender-invitados-fiesta-privada-madrid',
    '/blog/timing-animacion-boda-madrid-coctel-banquete',
    '/blog/welcome-party-preboda-madrid-animacion-ideas',
]);

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const lowerPath = pathname.toLowerCase().replace(/\/$/, '') || '/';

    // Devolver HTTP 410 Gone limpio para posts informacionales retirados sin equivalente 1:1 (evita Soft 404 por 301 masivos)
    if (GONE_BLOG_PATHS.has(lowerPath)) {
        return new NextResponse('410 Gone - Contenido retirado permanentemente.', {
            status: 410,
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'X-Robots-Tag': 'noindex',
                'Cache-Control': 'public, max-age=86400, s-maxage=86400',
            },
        });
    }

    // Redirigir URLs con mayúsculas a minúsculas permanentemente (308)
    if (pathname !== pathname.toLowerCase()) {
        const url = request.nextUrl.clone();
        url.pathname = pathname.toLowerCase();
        return NextResponse.redirect(url, 308);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|api|favicon\\.ico|.*\\..*).*[A-Z].*)',
        '/blog/animacion-coctel-boda-madrid-ideas',
        '/blog/boda-tipo-coctel-madrid-animacion-magia',
        '/blog/como-sorprender-invitados-boda-coctel',
        '/blog/family-day-empresas-madrid-magia-familiar',
        '/blog/ideas-entretenimiento-fiestas-privadas-madrid',
        '/blog/ideas-originales-entretenimiento-bodas-madrid',
        '/blog/magia-banquete-sobremesa-boda-madrid',
        '/blog/mago-aniversario-empresa-madrid',
        '/blog/mago-bodas-2027-madrid-reserva-fechas',
        '/blog/mago-domicilio-cenas-privadas-madrid',
        '/blog/mago-en-casa-cenas-privadas-madrid-experiencia-vip',
        '/blog/mago-eventos-empresariales-con-asesoria-madrid',
        '/blog/mago-eventos-lujo-marcas-vip-madrid',
        '/blog/mago-fiesta-jubilacion-madrid',
        '/blog/mago-fiestas-privadas-la-moraleja-pozuelo-madrid',
        '/blog/mago-hoteles-rooftops-terrazas-madrid',
        '/blog/mago-inauguraciones-lanzamientos-producto-madrid',
        '/blog/mago-para-bodas-otono-invierno-madrid',
        '/blog/mago-para-fiestas-de-empresa-en-fincas-madrid',
        '/blog/regalo-original-experiencia-magia-madrid',
        '/blog/sorprender-invitados-fiesta-privada-madrid',
        '/blog/timing-animacion-boda-madrid-coctel-banquete',
        '/blog/welcome-party-preboda-madrid-animacion-ideas',
    ],
};
