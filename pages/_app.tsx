import '../styles/globals.css'
import styles from '../styles/common/Main.module.css'
import type { AppProps } from 'next/app'
import { appWithTranslation } from 'next-i18next/pages'
import Navigator from '../components/navigator/navigator'
import Footer from '../components/footer/footer'
import Script from 'next/script'
import { Sora } from 'next/font/google'

// Sora se descarga al compilar y se sirve desde el propio sitio
const sora = Sora({ subsets: ['latin', 'latin-ext'], variable: '--font-sora', display: 'swap' })


function MyApp({ Component, pageProps }: AppProps) {
    return (
        <>
            <div className={`${sora.variable} ${styles.layout}`}>
                <Navigator />
                <main className={styles.main}>
                    <Component {...pageProps} />
                </main>
                <Footer />
            </div>
            <Script src="https://kit.fontawesome.com/e203f7df3c.js" crossOrigin="anonymous" />
        </>
    )
}

export default appWithTranslation(MyApp)
