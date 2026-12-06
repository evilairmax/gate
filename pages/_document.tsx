import { Html, Head, Main, NextScript } from 'next/document'

/*
 * Fija el tema antes de que se pinte la página, para que no parpadee en claro:
 * usa la elección guardada con el botón del menú o, si no hay, el modo del sistema.
 * Mientras no se haya elegido nada, sigue los cambios del sistema en vivo.
 */
const themeScript = `(function () {
  var d = document.documentElement, m = window.matchMedia('(prefers-color-scheme: dark)');
  function saved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function apply() { var s = saved(); d.dataset.theme = s === 'dark' || s === 'light' ? s : (m.matches ? 'dark' : 'light'); }
  apply();
  m.addEventListener('change', function () { if (!saved()) apply(); });
})();`

export default function Document() {
    return (
        <Html>
            <Head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}
