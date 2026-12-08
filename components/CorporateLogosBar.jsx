import Image from 'next/image';

const corporateLogos = [
    { name: "Maisons du Monde", src: "/images/logos/monochrome/logo-maisons-du-monde.webp", width: 367, height: 164, customClass: "max-h-8 sm:max-h-10 md:max-h-12 max-w-[95px] sm:max-w-[125px] md:max-w-[145px]" },
    { name: "Movistar Estudiantes", src: "/images/logos/monochrome/logo-movistar.webp", width: 134, height: 151, customClass: "max-h-9 sm:max-h-12 md:max-h-14 max-w-[85px] sm:max-w-[110px] md:max-w-[125px]" },
    { name: "Alcampo", src: "/images/logos/monochrome/logo-alcampo.webp", width: 122, height: 136, customClass: "max-h-9 sm:max-h-12 md:max-h-14 max-w-[85px] sm:max-w-[110px] md:max-w-[125px]" },
    { name: "Ahorramás", src: "/images/logos/monochrome/logo-ahorramas.webp", width: 180, height: 27, customClass: "max-h-5 sm:max-h-6 md:max-h-7 max-w-[100px] sm:max-w-[125px] md:max-w-[145px]" },
    { name: "Index Exchange", src: "/images/logos/monochrome/logo-index.webp", width: 626, height: 281, customClass: "max-h-8 sm:max-h-10 md:max-h-12 max-w-[90px] sm:max-w-[120px] md:max-w-[140px]" },
    { name: "Zeppelin TV", src: "/images/logos/monochrome/logo-zeppelin.webp", width: 1051, height: 483, customClass: "max-h-8 sm:max-h-10 md:max-h-12 max-w-[90px] sm:max-w-[120px] md:max-w-[140px]" },
    { name: "Catering Senescal", src: "/images/logos/monochrome/logo-senescal.webp", width: 166, height: 110, customClass: "max-h-9 sm:max-h-12 md:max-h-14 max-w-[90px] sm:max-w-[115px] md:max-w-[130px]" },
    { name: "Makaa Eventos", src: "/images/logos/monochrome/logo-makaa.webp", width: 662, height: 250, customClass: "max-h-6 sm:max-h-8 md:max-h-9 max-w-[80px] sm:max-w-[105px] md:max-w-[125px]" }
];

export default function CorporateLogosBar({ 
    title = "Empresas que confían en mi magia",
    subtitle = "¡Y siguen confiando!",
    className = "" 
}) {
    return (
        <section aria-label="Empresas que confían en Ángel Ruiz" className={`w-full relative z-20 ${className}`}>
            {/* Versión Móvil: Cinta fluida y minimalista que no abruma al usuario */}
            <div className="sm:hidden w-full py-5 px-4 overflow-hidden">
                <p className="text-center text-[10px] uppercase font-bold tracking-[0.22em] text-[#d4a853]/90 mb-3">
                    {title}
                </p>
                <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_32px,_black_calc(100%-32px),transparent_100%)]">
                    <div className="flex shrink-0 items-center gap-7 animate-marquee py-1">
                        {corporateLogos.map((logo, idx) => (
                            <div 
                                key={`m-logo-1-${idx}`} 
                                className="h-9 flex items-center shrink-0 opacity-80"
                            >
                                <Image
                                    src={logo.src}
                                    alt={`Logo corporativo de ${logo.name}`}
                                    width={logo.width}
                                    height={logo.height}
                                    loading="lazy"
                                    className="max-h-7 max-w-[85px] w-auto object-contain filter grayscale contrast-125 brightness-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex shrink-0 items-center gap-7 animate-marquee py-1" aria-hidden="true">
                        {corporateLogos.map((logo, idx) => (
                            <div 
                                key={`m-logo-2-${idx}`} 
                                className="h-9 flex items-center shrink-0 opacity-80"
                            >
                                <Image
                                    src={logo.src}
                                    alt={`Logo corporativo de ${logo.name}`}
                                    width={logo.width}
                                    height={logo.height}
                                    loading="lazy"
                                    className="max-h-7 max-w-[85px] w-auto object-contain filter grayscale contrast-125 brightness-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Versión Tablet / Desktop: Muro tradicional completo */}
            <div className="hidden sm:block py-10 md:py-16 px-4 sm:px-6">
                <div className="max-w-6xl mx-auto bg-[#070b16] rounded-3xl p-8 md:p-14 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl">
                    <div className="text-center mb-8 md:mb-12">
                        <h2 className="text-3xl md:text-5xl font-[Cinzel] font-extrabold text-white tracking-wide mb-2 uppercase leading-tight">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="text-sm md:text-base font-semibold text-[#d4a853] tracking-widest uppercase">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 md:gap-8 items-center justify-items-center">
                        {corporateLogos.map((logo, idx) => (
                            <div 
                                key={`d-logo-${idx}`} 
                                className="w-full h-20 md:h-24 flex items-center justify-center p-2 opacity-80 hover:opacity-100 hover:scale-105 active:scale-95 transition-all duration-300"
                            >
                                <Image
                                    src={logo.src}
                                    alt={`Logo corporativo de ${logo.name}`}
                                    width={logo.width}
                                    height={logo.height}
                                    loading="lazy"
                                    className={`w-auto object-contain ${logo.customClass || 'max-h-12 md:max-h-14 max-w-[115px] md:max-w-[145px]'}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
