import { useEffect, useRef, useState } from 'react'
import { GetStaticProps } from 'next'
import { useRouter } from 'next/router'
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations'
import { useTranslation } from 'next-i18next/pages'
import Header from '../components/header/header'
import PageGlow from '../components/page-glow/page-glow'
import styles from '../styles/Contact.module.css'

const CONTACT_MAIL = 'rodolfo@thie.dev'

const channels = [
    { name: 'LinkedIn', handle: '/in/rodolfo-thiede', icon: 'fa-linkedin-in', url: 'https://www.linkedin.com/in/rodolfo-thiede/' },
    { name: 'GitHub', handle: '@evilairmax', icon: 'fa-github', url: 'https://github.com/evilairmax' },
    { name: 'GitLab', handle: '@7-7-7-7-7-7', icon: 'fa-gitlab', url: 'https://gitlab.com/7-7-7-7-7-7' }
]

/** Hora actual en Santiago; se calcula solo en el cliente para no desalinear la hidratación. */
const useSantiagoTime = (locale: string) => {
    const [time, setTime] = useState<string>()
    useEffect(() => {
        const format = new Intl.DateTimeFormat(locale === 'es' ? 'es-CL' : 'en-US', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'America/Santiago'
        })
        const tick = () => setTime(format.format(new Date()))
        tick()
        const id = setInterval(tick, 30000)
        return () => clearInterval(id)
    }, [locale])
    return time
}

const Contact = () => {
    const { t } = useTranslation('contact')
    const { locale = 'es' } = useRouter()
    const time = useSantiagoTime(locale)
    const [copied, setCopied] = useState(false)
    const copiedTimer = useRef<number | undefined>(undefined)

    useEffect(() => () => window.clearTimeout(copiedTimer.current), [])

    const copyMail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_MAIL)
        } catch {
            return
        }
        setCopied(true)
        window.clearTimeout(copiedTimer.current)
        copiedTimer.current = window.setTimeout(() => setCopied(false), 1800)
    }

    return (
        <>
            <Header title={t('header.title')} description={t('header.description')} />
            <PageGlow section="contact" />
            <div className={styles.page}>
                <header className={styles.intro}>
                    <p className={styles.eyebrow}>{t('eyebrow')}</p>
                    <h1 className={styles.title}>{t('title')}</h1>
                    <p className={styles.lead}>{t('lead')}</p>
                </header>

                <section className={styles.email}>
                    <div>
                        <small className={styles.emailLabel}>{t('write_to')}</small>
                        <a className={styles.address} href={`mailto:${CONTACT_MAIL}`}>{CONTACT_MAIL}</a>
                    </div>
                    <div className={styles.buttons}>
                        <a className={`${styles.btn} ${styles.primary}`} href={`mailto:${CONTACT_MAIL}`}>
                            <i className="fa-solid fa-paper-plane" aria-hidden="true"></i> {t('write')}
                        </a>
                        <button type="button" className={`${styles.btn} ${styles.ghost}`} onClick={copyMail}>
                            <i className={`fa-solid ${copied ? 'fa-check' : 'fa-copy'}`} aria-hidden="true"></i>
                            <span aria-live="polite">{copied ? t('copied') : t('copy')}</span>
                        </button>
                    </div>
                </section>

                <ul className={styles.channels}>
                    {channels.map((channel) => (
                        <li key={channel.name}>
                            <a className={styles.channel} href={channel.url} target="_blank" rel="noreferrer noopener">
                                <span className={styles.channelIcon} aria-hidden="true"><i className={`fa-brands ${channel.icon}`}></i></span>
                                <span>
                                    <b className={styles.channelName}>{channel.name}</b>
                                    <span className={styles.channelHandle}>{channel.handle}</span>
                                </span>
                                <i className={`${styles.external} fa-solid fa-arrow-up-right-from-square`} aria-hidden="true"></i>
                            </a>
                        </li>
                    ))}
                </ul>

                <p className={styles.time}>
                    <i className={styles.dot} aria-hidden="true"></i>
                    {t('location')}
                    {time && <> · {t('local_time')} <b>{time}</b></>}
                </p>
            </div>
        </>
    )
}

export const getStaticProps: GetStaticProps = async ({ locale } : any) => {
    return {
        props: {
            ...await serverSideTranslations(
                locale,
                [
                    'contact',
                    'navigator'
                ]
            ),
        }
    }
}

export default Contact
