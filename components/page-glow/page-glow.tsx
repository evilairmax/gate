import styles from '../../styles/components/PageGlow.module.css'

export type Section = 'home' | 'about' | 'projects' | 'contact'

type PageGlowProps = {
    /** Sección de la página: define el color del resplandor, en claro y en oscuro. */
    section: Section
}

/** Fondo de toda la página: un resplandor radial suave con el color de la sección. */
const PageGlow = ({ section }: PageGlowProps) => (
    <div className={`${styles.glow} ${styles[section]}`} aria-hidden="true" />
)

export default PageGlow
