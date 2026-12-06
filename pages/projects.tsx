import { GetStaticProps } from 'next'
import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations'
import styles from '../styles/Projects.module.css'
import { useTranslation } from 'next-i18next/pages'
import Header from '../components/header/header'
import PageGlow from '../components/page-glow/page-glow'
import { ProjectsData } from '../interfaces/project'

const Projects = () => {
    const { t } = useTranslation('projects')
    return (
        <>
            <Header title={t('header.title')} description={t('header.description')} />
            <PageGlow section="projects" />
            <div className={styles.page}>
                <header className={styles.intro}>
                    <p className={styles.eyebrow}>{t('eyebrow')}</p>
                    <h1 className={styles.title}>{t('title')}</h1>
                    <p className={styles.lead}>{t('intro')}</p>
                </header>

                <ul className={styles.grid}>
                    {ProjectsData.map((project) => (
                        <li key={project.name}>
                            {/* Toda la tarjeta enlaza al repositorio */}
                            <a className={styles.card} href={project.repoUrl} target="_blank" rel="noreferrer noopener">
                                <div className={styles.cardTop}>
                                    <span className={styles.icon} aria-hidden="true">
                                        <i className={`fa-solid ${project.icon}`} />
                                    </span>
                                    <span className={styles.type}>{t(`type_${project.type}`)}</span>
                                </div>
                                <h2 className={styles.name}>{project.name}</h2>
                                <p className={styles.description}>{t(project.description)}</p>
                                <ul className={styles.chips}>
                                    {project.technologies.map((tech) => (
                                        <li key={tech} className={styles.chip}>{tech}</li>
                                    ))}
                                </ul>
                                <span className={styles.link}>
                                    <i className="fa-brands fa-github" aria-hidden="true" /> {t('view_code')}
                                    <i className={`fa-solid fa-arrow-right ${styles.arrow}`} aria-hidden="true" />
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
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
                    'projects',
                    'navigator'
                ]
            ),
        }
    }
}

export default Projects
