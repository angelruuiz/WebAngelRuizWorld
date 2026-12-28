"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Share2, WhatsApp } from './Icons';

const Footer = ({ onOpenContact, isLight = false }) => {
    const pathname = usePathname() || '';
    
    let waMessage = 'Hola Ángel, quisiera consultar disponibilidad y presupuesto para un evento';
    if (pathname.includes('/bodas')) {
        waMessage = '¡Hola Ángel! Nos casamos y nos gustaría consultar disponibilidad y presupuesto para nuestra boda';
    } else if (pathname.includes('/empresas') || pathname.includes('navidad') || pathname.includes('cenas')) {
        waMessage = 'Hola Ángel, quisiera consultar disponibilidad y tarifas para un evento de empresa / cena corporativa';
    } else if (pathname.includes('/comuniones')) {
        waMessage = 'Hola Ángel, me gustaría consultar disponibilidad y presupuesto para una comunión familiar';
    } else if (pathname.includes('/cumpleanos') || pathname.includes('fiestas')) {
        waMessage = 'Hola Ángel, me gustaría consultar disponibilidad para una fiesta de cumpleaños privada';
    } else if (pathname.startsWith('/mago-') && !pathname.includes('close-up') && !pathname.includes('madrid')) {
        const slug = pathname.replace('/mago-', '').replace(/-/g, ' ');
        const city = slug.charAt(0).toUpperCase() + slug.slice(1);
        waMessage = `Hola Ángel, organizamos un evento en ${city} y nos gustaría consultar fechas y tarifas`;
    }
    
    const waUrl = `https://wa.me/34648055636?text=${encodeURIComponent(waMessage)}`;
    return (
        <>
        <div className="divider-animated"></div>
        <footer className={`mt-0 bg-gradient-to-b from-[#0a0806] via-[#120e0a] to-[#0a0806] text-slate-200 backdrop-blur-sm text-left relative z-10 font-[Inter]`}>
            <div className="w-full px-6 py-16 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 items-start">
                    
                    {/* Column 1: Marca */}
                    <div className="space-y-6">
                        <p className={`text-2xl font-[Cinzel] text-transparent bg-clip-text bg-gradient-to-r from-[#d4a853] to-[#f3e5c8] font-bold`}>
                            Ángel Ruiz | Mago e Ilusionista
                        </p>
                        <p className={`text-slate-400 text-sm leading-relaxed`}>
                            Ilusionista profesional para eventos corporativos exclusivos, celebraciones privadas y bodas en Madrid.
                        </p>
                        <button onClick={onOpenContact} className="text-[#d4a853] hover:text-[#f3e5c8] transition-colors flex items-center gap-2 text-sm font-semibold tracking-wider uppercase mt-4 group">
                            <span>Contratar a Ángel Ruiz</span> <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        
                        <div className="flex flex-wrap gap-4 pt-2">
                            <a href="https://instagram.com/angellruuiz" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#d4a853] transition-colors text-sm">Instagram</a>
                            <a href="https://tiktok.com/@angellruuiz" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#d4a853] transition-colors text-sm">TikTok</a>
                            <a href="https://x.com/angellruuizz" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#d4a853] transition-colors text-sm">X</a>
                        </div>
                    </div>

                    {/* Column 2: Servicios & Eventos */}
                    <nav aria-label="Servicios & Eventos" className="space-y-6">
                        <p className="text-lg font-[Cinzel] font-bold text-white tracking-wider">Servicios & Eventos</p>
                        <div className="flex flex-col gap-3 text-sm text-slate-300">
                            <Link href="/mago-madrid" className="hover:text-[#d4a853] transition-colors w-fit">Mago en Madrid</Link>
                            <Link href="/particulares/bodas" className="hover:text-[#d4a853] transition-colors w-fit">Mago para Bodas</Link>
                            <Link href="/empresas" className="hover:text-[#d4a853] transition-colors w-fit">Mago para Empresas</Link>
                            <Link href="/empresas/mago-cenas-empresa-madrid" className="hover:text-[#d4a853] transition-colors w-fit">Cenas de Empresa & Navidad</Link>
                            <Link href="/empresas/mago-conferenciante-madrid" className="hover:text-[#d4a853] transition-colors w-fit">Mago Conferenciante</Link>
                            <Link href="/empresas/mago-para-restaurantes-madrid" className="hover:text-[#d4a853] transition-colors w-fit">Mago para Restaurantes</Link>
                            <Link href="/mago-cartomagia-madrid" className="hover:text-[#d4a853] transition-colors w-fit">Cartomagia de Autor</Link>
                            <Link href="/mago-close-up-madrid" className="hover:text-[#d4a853] transition-colors w-fit">Magia de Cerca Close-Up</Link>
                            <Link href="/particulares/fiestas-cumpleanos-madrid" className="hover:text-[#d4a853] transition-colors w-fit">Fiestas y Cumpleaños</Link>
                            <Link href="/particulares/comuniones" className="hover:text-[#d4a853] transition-colors w-fit">Comuniones</Link>
                            <Link href="/clases" className="hover:text-[#d4a853] transition-colors w-fit">Clases de Magia</Link>
                            <Link href="/galeria" className="hover:text-[#d4a853] transition-colors w-fit">Galería de Eventos</Link>
                            <Link href="/valoraciones" className="hover:text-[#d4a853] transition-colors w-fit">Valoraciones Reales</Link>
                            <Link href="/sobre-mi" className="hover:text-[#d4a853] transition-colors w-fit">Sobre Mí</Link>
                            <Link href="/blog" className="hover:text-[#d4a853] transition-colors w-fit">Blog</Link>
                            <Link href="/contratar-mago-madrid" className="hover:text-[#d4a853] transition-colors w-fit">Tarifas y Dossier</Link>
                        </div>
                    </nav>

                    {/* Column 3: Zonas de Madrid */}
                    <nav aria-label="Zonas de Madrid" className="space-y-6">
                        <p className="text-lg font-[Cinzel] font-bold text-white tracking-wider">Zonas de Madrid</p>
                        <div className="space-y-4 text-sm text-slate-400">
                            <div>
                                <p className="text-[#d4a853] font-semibold mb-2">Sierra & Noroeste</p>
                                <div className="leading-relaxed">
                                    <Link href="/mago-torrelodones" className="hover:text-white transition-colors">Torrelodones</Link>, <Link href="/mago-las-rozas" className="hover:text-white transition-colors">Las Rozas</Link>, <Link href="/mago-majadahonda" className="hover:text-white transition-colors">Majadahonda</Link>, <Link href="/mago-pozuelo" className="hover:text-white transition-colors">Pozuelo</Link>, <Link href="/mago-boadilla" className="hover:text-white transition-colors">Boadilla</Link>, <Link href="/mago-villalba" className="hover:text-white transition-colors">Collado Villalba</Link>, <Link href="/mago-galapagar" className="hover:text-white transition-colors">Galapagar</Link>, <Link href="/mago-el-escorial" className="hover:text-white transition-colors">El Escorial</Link>, <Link href="/mago-las-matas" className="hover:text-white transition-colors">Las Matas</Link>, <Link href="/mago-sierra-madrid" className="hover:text-white transition-colors">Sierra de Madrid</Link>.
                                </div>
                            </div>
                            <div>
                                <p className="text-[#d4a853] font-semibold mb-2 mt-4">Madrid Centro & Sur</p>
                                <div className="leading-relaxed">
                                    <Link href="/mago-alcorcon" className="hover:text-white transition-colors">Alcorcón</Link>, <Link href="/mago-leganes" className="hover:text-white transition-colors">Leganés</Link>, <Link href="/mago-mostoles" className="hover:text-white transition-colors">Móstoles</Link>, <Link href="/mago-getafe" className="hover:text-white transition-colors">Getafe</Link>, <Link href="/mago-alcobendas" className="hover:text-white transition-colors">Alcobendas</Link>.
                                </div>
                            </div>
                        </div>
                    </nav>

                    {/* Column 4: Contacto Directo */}
                    <div className="space-y-6">
                        <p className="text-lg font-[Cinzel] font-bold text-white tracking-wider">Contacto Directo</p>
                        <div className="flex flex-col gap-4 text-sm text-slate-400">
                            <a href="tel:+34648055636" className="hover:text-[#d4a853] transition-colors flex items-center gap-2 w-fit">
                                +34 648 05 56 36
                            </a>
                            <a href="mailto:info@angelruiz.world" className="hover:text-[#d4a853] transition-colors flex items-center gap-2 w-fit">
                                info@angelruiz.world
                            </a>
                            <p className="flex items-start gap-2">
                                Torrelodones · Comunidad de Madrid
                            </p>
                            <div className="pt-2">
                                <a 
                                    href="https://www.google.com/search?q=%C3%81ngel+Ruiz+Mago+e+Ilusionista&si=AE1YtOpq69kQPYJq7TIn_jext5SiMwQcb6Hqfr7QepP6tJJpjxxm8uN8Zj8gXbRThCA0dqOTKKnoP1rdWc4GqyqO2bKbWfqsHXjGeyQRTmrHnWHBn9wKhEzJxiJeiVnIQ6f7Qe-aM4TANzD10CaC73LbtE26xVuKIQ%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 text-xs text-amber-300 transition-all group"
                                    aria-label="Ver ficha y opiniones de Ángel Ruiz en Google Maps"
                                >
                                    <span className="text-amber-400">★ 5.0</span>
                                    <span className="text-slate-300">Google Business Profile</span>
                                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                                </a>
                            </div>
                            
                            <a 
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 flex items-center justify-center gap-2 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition-colors w-fit px-5 py-2.5 rounded-full font-medium"
                            >
                                <WhatsApp className="w-5 h-5" />
                                Contactar por WhatsApp
                            </a>
                        </div>
                    </div>

                </div>
            </div>

            {/* Subfooter */}
            <div className="border-t border-white/10 w-full">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
                    <p>
                        © 2026 Ángel Ruiz | Marca Oficial Registrada. Todos los derechos reservados.
                        {pathname === '/' && (
                            <span className="text-slate-500">
                                {' '}· Desarrollo web por{' '}
                                <a
                                    href="https://tuwebclara.com"
                                    target="_blank"
                                    rel="noopener"
                                    className="hover:text-[#d4a853] transition-colors"
                                >
                                    TuWebClara
                                </a>
                            </span>
                        )}
                    </p>
                    <div className="flex flex-wrap gap-4 md:gap-6 items-center">
                        <Link href="/aviso-legal" className="hover:text-[#d4a853] transition-colors">Aviso Legal</Link>
                        <Link href="/privacidad" className="hover:text-[#d4a853] transition-colors">Política de Privacidad</Link>
                        <Link href="/cookies" className="hover:text-[#d4a853] transition-colors">Política de Cookies</Link>
                    </div>
                </div>
            </div>
            
            {/* Spacer for bottom tab bar on mobile */}
            <div className="h-20 md:h-0 w-full" />
        </footer>
        </>
    );
};

export default Footer;
