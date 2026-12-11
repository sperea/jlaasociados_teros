/**
 * Custom HTML shell for expo-router static rendering (output: 'static').
 *
 * Without this file, expo-router uses its built-in minimal Html component
 * (node_modules/expo-router/build/static/html.js), which renders a bare
 * <head> with only charset + viewport — dropping every meta tag, OG tag,
 * PWA manifest link, theme-color, JSON-LD, service worker registration, and
 * the loading screen / watchdog that live in public/index.html.
 *
 * This component is rendered server-side for every route during SSG. The
 * <head> children are wrapped in <Head> (react-helmet-async, vendored by
 * expo-router) so they are injected into the static HTML at build time.
 *
 * Children (the React app root) are rendered into <body> by expo-router.
 */
import { ScrollViewStyleReset } from "expo-router/html"

export default function RootHTML({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"
        />

        {/* Runtime config (WEBCFG-REQ-6): the serving container writes /config.js from
            its environment; it must run before the bundle, hence a classic sync script
            here. Metro and native have no such file and fall back to EXPO_PUBLIC_*. */}
        <script src="/config.js" />

        {/* Teros Design System v0.3.0 — brand fonts (Geist, Goudy Bookletter, Geist Mono), all OFL
            and self-hosted: /fonts/teros-fonts.css. */}
        <link rel="stylesheet" href="/fonts/teros-fonts.css" />
        <link rel="stylesheet" href="/fonts/phosphor/regular.css" />
        <link rel="stylesheet" href="/fonts/phosphor/bold.css" />
        <link rel="stylesheet" href="/fonts/phosphor/fill.css" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              /* Phosphor glyph map: the two stylesheet links above (official 2.1.1 styles). */
              /* Chat message list — overlay scrollbar, macOS style: hidden
                 until the window is hovered, thin, no track. Firefox via
                 scrollbar-width/scrollbar-color on hover. */
              .chat-scroll { scrollbar-width: none; -ms-overflow-style: none; }
              .chat-scroll::-webkit-scrollbar { width: 8px; height: 8px; }
              .chat-scroll::-webkit-scrollbar-track { background: transparent; }
              .chat-scroll::-webkit-scrollbar-thumb {
                background: transparent; border-radius: 100px;
                background-clip: padding-box; border: 2px solid transparent;
              }
              .chat-scroll:hover { scrollbar-width: thin; scrollbar-color: rgba(127,120,143,0.45) transparent; }
              .chat-scroll:hover::-webkit-scrollbar-thumb { background-color: rgba(127,120,143,0.45); }
              .chat-scroll:hover::-webkit-scrollbar-thumb:hover { background-color: rgba(127,120,143,0.7); }
              /* OS prototype (design-testing): the page is the frame, text is
                 Geist 400, selection is the violet wash. */
              html, body { overscroll-behavior: none; }
              body { font-family: 'Geist', system-ui, -apple-system, sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
              ::selection { background: rgba(212,33,41,0.18); }
              button, input, textarea, select { font-family: inherit; }
              [data-theme="dark"] { color-scheme: dark; }
              [data-theme="light"] { color-scheme: light; }
              /* thin, quiet scrollbars everywhere */
              * { scrollbar-width: thin; scrollbar-color: rgba(127,120,143,0.35) transparent; }
              *::-webkit-scrollbar { width: 8px; height: 8px; }
              *::-webkit-scrollbar-track { background: transparent; }
              *::-webkit-scrollbar-thumb { background: rgba(127,120,143,0.35); border-radius: 100px; border: 2px solid transparent; background-clip: padding-box; }
              /* page-in: the staggered entrance of the prototype */
              @keyframes teros-view-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
              .teros-view-in { animation: teros-view-in 0.4s cubic-bezier(.2,0,0,1) both; }
              @media (prefers-reduced-motion: reduce) { .teros-view-in { animation: none; } }
            `,
          }}
        />

        {/* SEO Meta Tags */}
        <meta
          name="description"
          content="JLA Asociados - Plataforma de agentes inteligentes para automatizar tareas, gestionar proyectos y mejorar tu productividad."
        />
        <meta
          name="keywords"
          content="IA, asistente virtual, automatización, productividad, agentes IA, JLA Asociados, seguros"
        />
        <meta name="author" content="JLA Asociados" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph Meta Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="JLA Asociados" />
        <meta property="og:title" content="JLA Asociados" />
        <meta
          property="og:description"
          content="Plataforma de asistentes IA con capacidades avanzadas. Automatiza tareas, gestiona proyectos y potencia tu productividad."
        />
        <meta property="og:image" content="https://jlaasociados.com/jla-icon-512.png" />
        <meta property="og:image:alt" content="Logo de JLA Asociados" />
        <meta property="og:image:width" content="512" />
        <meta property="og:image:height" content="512" />
        <meta property="og:url" content="https://jlaasociados.com" />
        <meta property="og:locale" content="es_ES" />
        <meta property="og:locale:alternate" content="en_US" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="JLA Asociados" />
        <meta
          name="twitter:description"
          content="Plataforma de asistentes IA con capacidades avanzadas. Automatiza tareas, gestiona proyectos y potencia tu productividad."
        />
        <meta name="twitter:image" content="https://jlaasociados.com/jla-icon-512.png" />
        <meta name="twitter:image:alt" content="Logo de JLA Asociados" />

        {/* PWA Meta Tags */}
        <meta name="application-name" content="JLA Asociados" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="JLA Asociados" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#F5F5F7" />

        {/* Theme detection: read saved theme from localStorage before paint to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t='light';try{var r=localStorage.getItem('teros-ui-theme');if(r){var p=JSON.parse(r);if(p&&p.state&&(p.state.theme==='light'||p.state.theme==='dark')){t=p.state.theme}}}catch(e){}var d=document.documentElement;if(t==='light'){d.style.setProperty('--teros-loader-bg','#F5F5F7');d.style.setProperty('--teros-loader-text','#2F2F41');d.style.setProperty('--teros-loader-text-secondary','#666666');d.style.setProperty('--teros-loader-btn-text','#F5F5F7');d.style.setProperty('--teros-loader-btn-bg','#2F2F41')}else{d.style.setProperty('--teros-loader-bg','#141414');d.style.setProperty('--teros-loader-text','#FAF8F5');d.style.setProperty('--teros-loader-text-secondary','#666666');d.style.setProperty('--teros-loader-btn-text','#141414');d.style.setProperty('--teros-loader-btn-bg','#FAF8F5')}var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',t==='light'?'#F5F5F7':'#141414')}})()`,
          }}
        />

        <title>JLA Asociados</title>

        {/* Phosphor icons, self-hosted under /fonts: nothing loads from the internet. */}
        <link rel="stylesheet" href="/fonts/phosphor/regular.css" />
        <link rel="stylesheet" href="/fonts/phosphor/bold.css" />
        <link rel="stylesheet" href="/fonts/phosphor/fill.css" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              /* Phosphor glyph map: the two stylesheet links above (official 2.1.1 styles). */
            `,
          }}
        />

        {/* Canonical URL */}
        <link rel="canonical" href="https://jlaasociados.com" />

        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />

        {/* Favicon */}
        <link rel="icon" href="/jla-favicon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/jla-icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/jla-icon-512.png" />

        {/* Apple Touch Icons */}
        <link rel="apple-touch-icon" href="/jla-icon-192.png" />
        <link rel="apple-touch-icon" sizes="192x192" href="/jla-icon-192.png" />
        <link rel="apple-touch-icon" sizes="512x512" href="/jla-icon-512.png" />

        {/* Expo/React Native Web styles */}
        <ScrollViewStyleReset />

        {/* App Shell / Loading Screen */}
        <style
          id="teros-app-shell"
          dangerouslySetInnerHTML={{
            __html: `
      #teros-loading {
        position: fixed;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: var(--teros-loader-bg, #000000);
        color: var(--teros-loader-text, #ffffff);
        z-index: 9999;
        transition: opacity 0.4s ease-out;
      }
      #teros-loading.hidden {
        opacity: 0;
        pointer-events: none;
      }
      #teros-loading .shell-logo {
        width: min(280px, 72vw);
        height: auto;
        margin-bottom: 24px;
      }
      #teros-loading .shell-loader {
        width: 28px;
        height: 28px;
        margin: 8px 0 16px;
        border: 3px solid rgba(212,33,41,0.18);
        border-top-color: #D42129;
        border-radius: 50%;
        animation: jla-shell-spin 0.9s linear infinite;
      }
      @keyframes jla-shell-spin { to { transform: rotate(360deg); } }
      #teros-loading .shell-text {
        margin-top: 16px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
        color: var(--teros-loader-text-secondary, #a1a1aa);
        letter-spacing: 0.02em;
      }
      #teros-error {
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 32px;
      }
      #teros-error .shell-logo {
        width: min(220px, 65vw);
        height: auto;
        margin-bottom: 24px;
        opacity: 0.55;
      }
      #teros-error h1 {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 20px;
        font-weight: 600;
        margin: 0 0 8px;
        color: var(--teros-loader-text, #ffffff);
      }
      #teros-error p {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
        color: var(--teros-loader-text-secondary, #a1a1aa);
        margin: 0 0 24px;
        max-width: 320px;
        line-height: 1.5;
      }
      #teros-error .reload-btn {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
        font-weight: 500;
        color: var(--teros-loader-btn-text, #000000);
        background: var(--teros-loader-btn-bg, #ffffff);
        border: none;
        border-radius: 8px;
        padding: 10px 20px;
        cursor: pointer;
        transition: opacity 0.2s;
      }
      #teros-error .reload-btn:hover {
        opacity: 0.85;
      }
    `,
          }}
        />

        {/* Structured Data (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "JLA Asociados",
              applicationCategory: "ProductivityApplication",
              operatingSystem: "Web, iOS, Android",
              description:
                "Plataforma de asistentes IA personalizables con capacidades avanzadas para automatizar tareas y gestionar proyectos.",
              url: "https://jlaasociados.com",
              image: "https://jlaasociados.com/jla-icon-512.png",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              author: {
                "@type": "Organization",
                name: "JLA Asociados",
                url: "https://jlaasociados.com",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5.0",
                ratingCount: "1",
              },
            }),
          }}
        />
      </head>
      <body>
        <noscript>Necesitas habilitar JavaScript para usar JLA Asociados.</noscript>
        <div id="root">
          {/* App Shell: shown while React loads */}
          <div id="teros-loading">
            <img className="shell-logo" src="/logo-cabecera-360.webp" alt="JLA Asociados" />
            <div id="teros-shell-spinner" className="shell-loader" aria-hidden="true" />
            <div className="shell-text">Cargando JLA Asociados…</div>

            <div id="teros-error">
              <img className="shell-logo" src="/logo-cabecera-360.webp" alt="JLA Asociados" />
              <h1>No se pudo cargar la aplicación</h1>
              <p>
                No pudimos cargar JLA Asociados. Puede deberse a un problema temporal de red o del
                navegador.
              </p>
              <button type="button" className="reload-btn" onClick={() => window.location.reload()}>
                Reintentar
              </button>
            </div>
          </div>
        </div>

        {/* Register Service Worker for PWA */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').then(function(r){console.log('JLA SW registrado:',r.scope)}).catch(function(e){console.log('No se pudo registrar JLA SW:',e)})})}`,
          }}
        />

        {/* Loading Watchdog */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var M=60000,I=500,l=document.getElementById('teros-loading'),e=document.getElementById('teros-error'),t=0,n=null;function m(){var r=document.getElementById('root');if(!r)return false;var c=Array.from(r.children);return c.some(function(el){return el.id!=='teros-loading'})||document.body.classList.contains('app-mounted')}function s(){if(n)clearInterval(n);if(!l||!e)return;var p=document.getElementById('teros-shell-spinner'),x=l.querySelector('.shell-text');if(p)p.style.display='none';if(x)x.style.display='none';e.style.display='flex'}function c(){if(m()){if(n)clearInterval(n);l.classList.add('hidden');return}t+=I;if(t>=M){s()}}n=setInterval(c,I);setTimeout(c,100)})()`,
          }}
        />

        {children}
      </body>
    </html>
  )
}
