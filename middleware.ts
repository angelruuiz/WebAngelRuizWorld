import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Redirigir URLs con mayúsculas a minúsculas permanentemente (308)
    // Nota: HTTP->HTTPS lo gestiona Vercel Edge + HSTS y /particulares -> /particulares/bodas
    // ya está declarado en next.config.js (redirects), evitando invocar Edge Middleware en rutas estáticas.
    if (pathname !== pathname.toLowerCase()) {
        const url = request.nextUrl.clone();
        url.pathname = pathname.toLowerCase();
        return NextResponse.redirect(url, 308);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Ejecutar Edge Middleware únicamente en rutas que contengan mayúsculas
         * (excluyendo _next, api y recursos con extensión), para que `/` y todas
         * las URLs canónicas en minúsculas se sirvan directo desde el CDN estático.
         */
        '/((?!_next/static|_next/image|api|favicon\\.ico|.*\\..*).*[A-Z].*)',
    ],
};
