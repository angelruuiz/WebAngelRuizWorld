"use client";

import { useState } from 'react';
import Image from 'next/image';

export default function GalleryGrid({ images }) {
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', label: `Todas (${images.length})` },
        { id: 'bodas', label: `Bodas (${images.filter((i) => i.category === 'bodas').length})` },
        { id: 'empresas', label: `Empresas (${images.filter((i) => i.category === 'empresas').length})` },
        { id: 'closeup', label: `Magia de cerca (${images.filter((i) => i.category === 'closeup').length})` },
    ];

    const filteredImages =
        activeCategory === 'all'
            ? images
            : images.filter((img) => img.category === activeCategory);

    return (
        <div className="space-y-8">
            {/* Category Filter Tabs */}
            <div
                role="tablist"
                aria-label="Filtrar fotografías por tipo de evento"
                className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
            >
                {categories.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    return (
                        <button
                            key={cat.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                                isActive
                                    ? 'bg-[#d4a853] text-slate-950 border-[#d4a853] shadow-[0_0_20px_rgba(212,168,83,0.3)]'
                                    : 'bg-white/[0.03] text-slate-200 border-white/15 hover:border-amber-400/50 hover:text-white'
                            }`}
                        >
                            {cat.label}
                        </button>
                    );
                })}
            </div>

            {/* Curated Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                {filteredImages.map((img, idx) => (
                    <figure
                        key={img.src}
                        className="rounded-2xl border border-white/10 group bg-white/[0.03] overflow-hidden shadow-2xl transition-all duration-300 hover:border-[#d4a853]/40 flex flex-col"
                    >
                        <div className="relative w-full aspect-[4/3] bg-neutral-900/60 overflow-hidden">
                            <Image
                                src={img.src}
                                alt={img.alt}
                                width={img.width || 1200}
                                height={img.height || 900}
                                quality={80}
                                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${img.position || 'object-center'}`}
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                                priority={idx < 6}
                                loading={idx < 6 ? 'eager' : 'lazy'}
                                placeholder={img.blurDataURL ? 'blur' : 'empty'}
                                blurDataURL={img.blurDataURL}
                            />
                            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-amber-300">
                                {img.categoryLabel}
                            </span>
                        </div>
                        <figcaption className="p-4 text-xs sm:text-sm text-slate-200 font-light leading-relaxed border-t border-white/[0.06]">
                            {img.caption}
                        </figcaption>
                    </figure>
                ))}
            </div>
        </div>
    );
}
