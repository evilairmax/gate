import { serverSideTranslations } from 'next-i18next/pages/serverSideTranslations'
import { GetStaticProps } from 'next'
import { useRouter } from 'next/router'
import Header from '../components/header/header'
import PageGlow from '../components/page-glow/page-glow'
import { useTranslation } from 'next-i18next/pages'
import styles from '../styles/About.module.css'
import { FocusSkills, Skills, TranslatedSkills } from '../interfaces/skill'
import { Experiences } from '../interfaces/experience'
import { formatMonth, yearsOfExperience } from '../utils'

const About = () => {
    const { t } = useTranslation('about')
    const { locale } = useRouter()
    const years = yearsOfExperience()
    const currentJob = Experiences.find((experience) => experience.roles.some((role) => !role.end))
    const currentRole = currentJob?.roles.find((role) => !role.end)

    const skillLabel = (skill: string) => TranslatedSkills[skill] ? t(TranslatedSkills[skill]) : skill
    const period = (start: string, end?: string) =>
        `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : t('present')}`

    return (
        <>
            <Header title={t('header.title')} description={t('header.description')} />
            <PageGlow color="#e3f6e7" />
            <div className={styles.page}>

                {/* Presentación */}
                <section className={styles.hero}>
                    <div className={styles.avatar}>
                        <div className={styles.avatar__orbit} aria-hidden="true" />
                        <div className={styles.avatar__photo} role="img" aria-label="Rodolfo Thiede" />
                    </div>
                    <div className={styles.intro}>
                        <p className={styles.eyebrow}>{t('eyebrow')}</p>
                        <h1 className={styles.title}>{t('greeting')} <span>Rodolfo</span>.</h1>
                        <p className={styles.bio}>{t('bio_one', { years })}</p>
                        <p className={styles.bio}>{t('bio_two')}</p>
                        <p className={styles.personal}>{t('personal')}</p>
                        <ul className={styles.facts}>
                            <li>{t('fact_location')}</li>
                            <li>{t('fact_years', { years })}</li>
                            <li>{t('fact_english')}</li>
                            {currentJob && currentRole && <li>{currentRole.position} · {currentJob.company}</li>}
                        </ul>
                    </div>
                </section>

                {/* Stack */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>{t('skills')}</h2>
                    <div className={styles.focus}>
                        <span className={styles.focusLabel}>{t('focus')}</span>
                        {FocusSkills.map((skill) => (
                            <span key={skill} className={styles.focusChip}>{skillLabel(skill)}</span>
                        ))}
                    </div>
                    <div className={styles.skillGrid}>
                        {Skills.map((group) => (
                            <div key={group.name} className={styles.skillGroup}>
                                <h3 className={styles.skillGroupTitle}>{t(group.name)}</h3>
                                <ul className={styles.chips}>
                                    {group.values.map((value) => (
                                        <li
                                            key={value}
                                            className={`${styles.chip} ${FocusSkills.includes(value) ? styles.chipFocus : ''}`}
                                        >
                                            {skillLabel(value)}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Experiencia */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>{t('professional_experience')}</h2>
                    <ol className={styles.timeline}>
                        {Experiences.map((experience) => {
                            const isCurrent = experience.roles.some((role) => !role.end)
                            const latest = experience.roles[0]
                            const earliest = experience.roles[experience.roles.length - 1]
                            return (
                                <li
                                    key={experience.company}
                                    className={`${styles.job} ${isCurrent ? styles.jobCurrent : ''}`}
                                >
                                    <div
                                        className={styles.jobLogo}
                                        style={{ backgroundImage: `url(${experience.logo})`, backgroundSize: experience.logoSize }}
                                        aria-hidden="true"
                                    />
                                    <div className={styles.jobBody}>
                                        <div className={styles.jobHead}>
                                            <h3 className={styles.company}>{experience.company}</h3>
                                            <span className={styles.period}>{period(earliest.start, latest.end)}</span>
                                        </div>
                                        {experience.roles.length > 1 ? (
                                            /* Varios cargos en la misma empresa: empresa y logo una sola vez */
                                            <ol className={styles.roles}>
                                                {experience.roles.map((role) => (
                                                    <li key={role.start} className={styles.role}>
                                                        <div className={styles.roleHead}>
                                                            <p className={styles.position}>{role.position}</p>
                                                            <span className={styles.rolePeriod}>{period(role.start, role.end)}</span>
                                                        </div>
                                                        <p className={styles.description}>{t(role.jobDescription)}</p>
                                                    </li>
                                                ))}
                                            </ol>
                                        ) : (
                                            <>
                                                <p className={styles.position}>{latest.position}</p>
                                                <p className={styles.description}>{t(latest.jobDescription)}</p>
                                            </>
                                        )}
                                    </div>
                                </li>
                            )
                        })}
                    </ol>
                </section>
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
                    'about',
                    'navigator'
                ]
            ),
        }
    }
}

export default About
