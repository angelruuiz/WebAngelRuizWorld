"use client";
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-NWEPX8BGXB';
const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_ID || 'zozv4hbbvf';

function hasAnalyticsConsent() {
    if (typeof window === 'undefined') return false;
    try {
        const consent = localStorage.getItem('cookie_consent');
        const analyticsConsent = localStorage.getItem('cookie_analytics');
        const legacyAccepted = localStorage.getItem('cookies_accepted');
        return (
            consent === 'accepted' ||
            analyticsConsent === 'true' ||
            (consent === null && legacyAccepted === 'true')
        );
    } catch {
        return false;
    }
}

function sendGAEvent(eventName, params = {}) {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
    }
}

export default function AnalyticsLoader() {
    const pathname = usePathname();
    const firedDepthsRef = useRef(new Set());

    // 1. Load GA4 & Microsoft Clarity only after explicit RGPD analytics consent
    useEffect(() => {
        const loadTrackers = () => {
            if (typeof window === 'undefined' || !hasAnalyticsConsent()) return;

            // --- Google Analytics 4 (GA4) ---
            if (GA_MEASUREMENT_ID && !window.__gaLoaded) {
                window.__gaLoaded = true;
                window.dataLayer = window.dataLayer || [];
                window.gtag = function gtag() {
                    window.dataLayer.push(arguments);
                };

                const script = document.createElement('script');
                script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
                script.async = true;
                document.head.appendChild(script);

                window.gtag('js', new Date());
                window.gtag('config', GA_MEASUREMENT_ID, {
                    anonymize_ip: true,
                    send_page_view: true,
                });
            }

            // --- Microsoft Clarity (Heatmaps & Session Recordings) ---
            if (CLARITY_PROJECT_ID && !window.__clarityLoaded) {
                window.__clarityLoaded = true;
                (function (c, l, a, r, i, t, y) {
                    c[a] = c[a] || function () {
                        (c[a].q = c[a].q || []).push(arguments);
                    };
                    t = l.createElement(r);
                    t.async = 1;
                    t.src = 'https://www.clarity.ms/tag/' + i;
                    y = l.getElementsByTagName(r)[0];
                    if (y && y.parentNode) {
                        y.parentNode.insertBefore(t, y);
                    } else {
                        l.head.appendChild(t);
                    }
                })(window, document, 'clarity', 'script', CLARITY_PROJECT_ID);
            }
        };

        loadTrackers();

        const handleConsentUpdate = (e) => {
            if (e.detail?.analytics) {
                loadTrackers();
            }
        };

        window.addEventListener('cookie_consent_updated', handleConsentUpdate);
        return () => {
            window.removeEventListener('cookie_consent_updated', handleConsentUpdate);
        };
    }, []);

    // 2. Track Next.js client-side route transitions & reset scroll milestones
    useEffect(() => {
        firedDepthsRef.current = new Set();
        if (typeof window !== 'undefined' && window.__gaLoaded && typeof window.gtag === 'function') {
            window.gtag('config', GA_MEASUREMENT_ID, {
                page_path: pathname,
                anonymize_ip: true,
            });
        }
    }, [pathname]);

    // 3. Automatic Global UX & Conversion Tracking (WhatsApp, Phone, Form, Scroll Depth)
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const getScrollPercent = () => {
            const doc = document.documentElement;
            const scrollable = doc.scrollHeight - window.innerHeight;
            if (scrollable <= 0) return 100;
            return Math.min(100, Math.round((window.scrollY / scrollable) * 100));
        };

        const handleClick = (e) => {
            if (!hasAnalyticsConsent()) return;
            const anchor = e.target?.closest?.('a[href]');
            if (!anchor) return;
            const href = (anchor.getAttribute('href') || '').toLowerCase();
            const label = (anchor.textContent || '').trim().slice(0, 60);
            const scrollPct = getScrollPercent();

            if (href.includes('wa.me') || href.includes('whatsapp.com')) {
                sendGAEvent('cta_whatsapp_click', {
                    page_path: pathname,
                    link_text: label || 'WhatsApp',
                    scroll_percent: scrollPct,
                });
            } else if (href.startsWith('tel:')) {
                sendGAEvent('cta_phone_click', {
                    page_path: pathname,
                    link_text: label || 'Teléfono',
                    scroll_percent: scrollPct,
                });
            } else if (href.includes('/contratar-mago-madrid') || href.includes('/contacto')) {
                sendGAEvent('cta_booking_nav_click', {
                    page_path: pathname,
                    destination: href,
                    link_text: label,
                    scroll_percent: scrollPct,
                });
            }
        };

        const handleSubmit = (e) => {
            if (!hasAnalyticsConsent()) return;
            const form = e.target;
            sendGAEvent('cta_form_submit', {
                page_path: pathname,
                form_id: form?.id || form?.getAttribute?.('name') || 'contact_form',
                scroll_percent: getScrollPercent(),
            });
        };

        let scrollTicking = false;
        const handleScroll = () => {
            if (scrollTicking || !hasAnalyticsConsent()) return;
            scrollTicking = true;
            window.requestAnimationFrame(() => {
                const pct = getScrollPercent();
                for (const milestone of [25, 50, 75, 90]) {
                    if (pct >= milestone && !firedDepthsRef.current.has(milestone)) {
                        firedDepthsRef.current.add(milestone);
                        sendGAEvent('scroll_depth', {
                            page_path: pathname,
                            percent_scrolled: milestone,
                        });
                    }
                }
                scrollTicking = false;
            });
        };

        document.addEventListener('click', handleClick, { passive: true });
        document.addEventListener('submit', handleSubmit, { passive: true });
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            document.removeEventListener('click', handleClick);
            document.removeEventListener('submit', handleSubmit);
            window.removeEventListener('scroll', handleScroll);
        };
    }, [pathname]);

    return null;
}
