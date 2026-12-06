import Header from '../components/header/header'
import RotatingWords from '../components/rotating-words/rotating-words'
import PageGlow from '../components/page-glow/page-glow'
import styles from '../styles/Home.module.css'
import { GetStaticProps } from 'next'
import { useTranslation } from 'next-i18next/pages'
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations'


const Home = () => {
  const { t } = useTranslation('common')
  const roles = t('home.roles', { returnObjects: true })
  const words = Array.isArray(roles) ? roles as string[] : [String(roles)]
  return (
      <>
          <Header title={t('common.header.home')} description={t('common.header.description')} />
          <PageGlow color="#FFE4EC" />
          <div className={styles.intro}>
              <div className={styles.element}>
                  <div className={styles.avatar}>
                      <div className={styles.avatar__orbitOuter} aria-hidden="true" />
                      <div className={styles.avatar__orbit} aria-hidden="true" />
                      <div className={styles.avatar__photo} role="img" aria-label="Rodolfo Thiede" />
                  </div>
              </div>
              <h1 className={styles.h1}>
                  {t('home.meet_your')}<br />
                  <RotatingWords className={styles.role} words={words} />
              </h1>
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
                    'common',
                    'navigator'
                ]
            ),
        }
    }
}

export default Home
