"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';

export default function CookieBanner() {
    const pathname = usePathname();
    const [isVisible, setIsVisible] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

    useEffect(() => {
        if (pathname?.startsWith('/parpell')) return;

        const storedConsent = localStorage.getItem('cookie_consent');
        const legacyAccepted = localStorage.getItem('cookies_accepted');

        if (storedConsent === 'accepted' || (storedConsent === null && legacyAccepted === 'true')) {
            setAnalyticsEnabled(true);
        } else if (storedConsent === 'denied' || legacyAccepted === 'false') {
            setAnalyticsEnabled(false);
        }

        const handleOpenSettings = () => {
            const currentConsent = localStorage.getItem('cookie_consent');
            setAnalyticsEnabled(currentConsent === 'accepted');
            setShowSettings(true);
            setIsVisible(true);
        };

        window.addEventListener('open_cookie_settings', handleOpenSettings);
        window.openCookieSettings = handleOpenSettings;

        let timer;
        if (!storedConsent && legacyAccepted === null) {
            timer = setTimeout(() => {
                setIsVisible(true);
            }, 1500);
        }

        return () => {
            if (timer) clearTimeout(timer);
            window.removeEventListener('open_cookie_settings', handleOpenSettings);
        };
    }, [pathname]);

    if (pathname?.startsWith('/parpell')) {
        return null;
    }

    const saveConsent = (consentType, analyticsAllowed) => {
        try {
            localStorage.setItem('cookie_consent', consentType);
            localStorage.setItem('cookie_analytics', analyticsAllowed ? 'true' : 'false');
            localStorage.setItem('cookies_accepted', analyticsAllowed ? 'true' : 'false');
            localStorage.setItem('cookie_consent_date', new Date().toISOString());
        } catch (e) {
            console.error('Error guardando preferencia de cookies', e);
        }

        setIsVisible(false);
        setShowSettings(false);

        if (typeof window !== 'undefined') {
            window.dispatchEvent(
                new CustomEvent('cookie_consent_updated', {
                    detail: { consent: consentType, analytics: analyticsAllowed }
                })
            );
        }
    };

    const handleAcceptAll = () => {
        setAnalyticsEnabled(true);
        saveConsent('accepted', true);
    };

    const handleDenyAll = () => {
        setAnalyticsEnabled(false);
        saveConsent('denied', false);
    };

    const handleSaveCustom = () => {
        saveConsent(analyticsEnabled ? 'accepted' : 'denied', analyticsEnabled);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    role="dialog"
                    aria-modal="false"
                    aria-label="Aviso de cookies"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 24, opacity: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="fixed bottom-24 left-3 right-3 z-[999] md:bottom-5 md:left-5 md:right-auto md:max-w-[355px]"
                >
                    <div className="bg-slate-950/90 backdrop-blur-xl border border-white/12 px-4 py-3.5 rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.65)] text-slate-200">
                        <p className="text-[11.5px] leading-snug text-slate-300">
                            Usamos cookies técnicas y analíticas (GA4 y Clarity) para mejorar tu experiencia.{' '}
                            <Link
                                href="/cookies"
                                className="text-amber-400 hover:text-amber-300 underline underline-offset-2"
                            >
                                Política de cookies
                            </Link>
                        </p>

                        <AnimatePresence>
                            {showSettings && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden border-t border-white/10 mt-3 pt-2.5 space-y-2"
                                >
                                    <div className="flex items-center justify-between gap-2 text-[11px]">
                                        <div>
                                            <span className="font-semibold text-white">Técnicas</span>
                                            <span className="text-slate-400"> · Siempre activas</span>
                                        </div>
                                        <span className="text-[10px] text-emerald-400 font-medium">Activas</span>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 text-[11px]">
                                        <div>
                                            <span className="font-semibold text-white">Analíticas</span>
                                            <span className="text-slate-400"> · GA4 y Microsoft Clarity</span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                                            role="switch"
                                            aria-checked={analyticsEnabled}
                                            aria-label="Activar cookies analíticas"
                                            className={`w-9 h-5 rounded-full transition-colors relative flex-shrink-0 p-0.5 cursor-pointer ${
                                                analyticsEnabled ? 'bg-amber-500' : 'bg-slate-700'
                                            }`}
                                        >
                                            <span
                                                className={`w-4 h-4 rounded-full bg-white block transition-transform ${
                                                    analyticsEnabled ? 'translate-x-4' : 'translate-x-0'
                                                }`}
                                            />
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex items-center gap-2 mt-3">
                            <button
                                type="button"
                                onClick={handleDenyAll}
                                className="flex-1 py-1.5 px-2.5 rounded-lg text-[11px] font-semibold bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 transition-colors cursor-pointer"
                            >
                                Rechazar
                            </button>
                            {showSettings ? (
                                <button
                                    type="button"
                                    onClick={handleSaveCustom}
                                    className="flex-1 py-1.5 px-2.5 rounded-lg text-[11px] font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
                                >
                                    Guardar
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleAcceptAll}
                                    className="flex-1 py-1.5 px-2.5 rounded-lg text-[11px] font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
                                >
                                    Aceptar
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={() => setShowSettings(!showSettings)}
                                aria-label="Configurar cookies"
                                title="Configurar cookies"
                                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
                            >
                                <SlidersHorizontal className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
