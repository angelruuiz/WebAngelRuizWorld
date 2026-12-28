"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function BioCarousel({
    aspectRatio = "aspect-[3/4]",
    className = "",
    interval = 2000,
    alt = "Ángel Ruiz - Mago e Ilusionista Profesional en Madrid",
    priority = true
}) {
    const images = [
        { src: "/images/foto-bio.webp", width: 800, height: 1200 },
        { src: "/images/foto-bio-2.webp", width: 1200, height: 2133 }
    ];
    const [index, setIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const containerRef = useRef(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const handler = () => setIsVisible(!document.hidden);
        document.addEventListener('visibilitychange', handler);
        return () => document.removeEventListener('visibilitychange', handler);
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, interval);
        return () => clearInterval(timer);
    }, [interval, images.length, isVisible]);

    return (
        <div ref={containerRef} className={`relative w-full h-full ${aspectRatio ? aspectRatio : ""} overflow-hidden ${className}`}>
            <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.6 } }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={images[index].src}
                        alt={alt}
                        width={images[index].width}
                        height={images[index].height}
                        className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                        priority={priority}
                        fetchPriority={priority ? "high" : undefined}
                    />
                </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
        </div>
    );
}
