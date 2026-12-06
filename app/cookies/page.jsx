import NavFooterClient from '@/components/NavFooterClient';
import CookieSettingsTrigger from '@/components/CookieSettingsTrigger';
import { MagicCursor, ParticleBackground } from '@/components/VisualEffects';

export const metadata = {
    title: 'Política de Cookies',
    description: 'Información sobre el uso de cookies técnicas y analíticas (Google Analytics 4 y Microsoft Clarity) en angelruiz.world conforme a la normativa de la AEPD y el RGPD.',
    alternates: {
        canonical: 'https://angelruiz.world/cookies',
    },
    robots: {
        index: false,
        follow: true,
    },
};

export default function CookiesPage() {
    return (
        <NavFooterClient>
            <MagicCursor />
            <ParticleBackground />
            <main className="relative z-10 pt-24 pb-16 px-6 max-w-4xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-[Cinzel] text-white mb-8 uppercase">Política de Cookies</h1>
                <div className="prose prose-invert prose-sm max-w-none text-slate-300 space-y-6">
                    <p><strong className="text-white">Última actualización:</strong> Diciembre 2026</p>

                    <h2 className="text-xl font-[Cinzel] text-white">1. ¿Qué son las cookies?</h2>
                    <p>Una cookie es un pequeño fichero de texto que se descarga en tu navegador al acceder a determinadas páginas web. Permite a un sitio web recordar tus preferencias de privacidad, garantizar la seguridad de la navegación y, solo si nos das tu consentimiento expreso, medir cómo interactúan los usuarios con la página para mejorar su experiencia.</p>

                    <h2 className="text-xl font-[Cinzel] text-white">2. Qué tipos de cookies utiliza angelruiz.world</h2>
                    <p>En <strong>angelruiz.world</strong> <strong>no utilizamos cookies publicitarias ni vendemos tus datos a terceros</strong>. Las cookies analíticas permanecen completamente desactivadas hasta que pulsas expresamente en <em>Aceptar</em> en nuestro aviso de cookies.</p>

                    <div className="overflow-x-auto not-prose my-6">
                        <table className="w-full text-left border-collapse text-xs text-slate-300 border border-white/10 rounded-xl overflow-hidden">
                            <thead className="bg-white/5 text-white uppercase tracking-wider">
                                <tr>
                                    <th className="p-3 border-b border-white/10">Categoría</th>
                                    <th className="p-3 border-b border-white/10">Proveedor / Cookies</th>
                                    <th className="p-3 border-b border-white/10">Finalidad</th>
                                    <th className="p-3 border-b border-white/10">Duración</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                                <tr>
                                    <td className="p-3 font-semibold text-white">Técnicas (Necesarias)</td>
                                    <td className="p-3">Propia (<code>cookie_consent</code>, <code>cookie_analytics</code> en almacenamiento local)</td>
                                    <td className="p-3">Recordar tu elección sobre el consentimiento de cookies y garantizar el funcionamiento técnico básico de la web.</td>
                                    <td className="p-3">Persistente (hasta borrado o cambio)</td>
                                </tr>
                                <tr>
                                    <td className="p-3 font-semibold text-white">Analíticas (Opcionales)</td>
                                    <td className="p-3">Google Analytics 4 (<code>_ga</code>, <code>_ga_*</code>) con IP anonimizada</td>
                                    <td className="p-3">Medir estadísticas agregadas de visitas, páginas más consultadas, profundidad de scroll y clics en botones de contacto.</td>
                                    <td className="p-3">Hasta 2 años</td>
                                </tr>
                                <tr>
                                    <td className="p-3 font-semibold text-white">Analíticas UX (Opcionales)</td>
                                    <td className="p-3">Microsoft Clarity (<code>_clck</code>, <code>_clsk</code>, <code>CLID</code>)</td>
                                    <td className="p-3">Generar mapas de calor y análisis agregados de interacción anónimos para detectar problemas de usabilidad y mejorar el diseño.</td>
                                    <td className="p-3">De sesión a 1 año</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p>Adicionalmente, la web utiliza <strong>Vercel Analytics</strong> para métricas técnicas agregadas de rendimiento sin cookies de seguimiento personal.</p>

                    <h2 className="text-xl font-[Cinzel] text-white">3. Cambiar o revocar tu consentimiento</h2>
                    <p>Puedes aceptar, rechazar o revocar tu consentimiento para las cookies analíticas en cualquier momento con un solo clic desde el siguiente botón:</p>
                    <div className="not-prose my-4">
                        <CookieSettingsTrigger />
                    </div>

                    <h2 className="text-xl font-[Cinzel] text-white">4. Gestión de cookies desde tu navegador</h2>
                    <p>También puedes restringir, bloquear o eliminar cualquier cookie directamente desde la configuración de tu navegador:</p>
                    <ul className="list-disc pl-6 space-y-1">
                        <li><a href="https://support.google.com/chrome/answer/95647?hl=es" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">Google Chrome</a></li>
                        <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">Mozilla Firefox</a></li>
                        <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">Apple Safari</a></li>
                        <li><a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:underline">Microsoft Edge</a></li>
                    </ul>

                    <h2 className="text-xl font-[Cinzel] text-white">5. Transferencias internacionales y contacto</h2>
                    <p>El uso de Google Analytics (Google LLC) y Microsoft Clarity (Microsoft Corporation) puede implicar transferencias internacionales de datos a EE. UU., amparadas en el Marco de Privacidad de Datos UE-EE. UU. (EU-U.S. Data Privacy Framework) y cláusulas contractuales tipo.</p>
                    <p>Si tienes cualquier duda sobre nuestra política de cookies o deseas ejercer tus derechos de protección de datos, puedes escribirnos a <strong>info@angelruiz.world</strong>.</p>
                </div>
            </main>
        </NavFooterClient>
    );
}
