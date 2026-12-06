import { CSSProperties } from 'react'
import styles from '../../styles/components/PageGlow.module.css'

type PageGlowProps = {
    /** Tono claro de la página; el resplandor se desvanece desde él hacia el blanco. */
    color: string
}

/** Fondo de toda la página: un resplandor radial suave con el color de la sección. */
const PageGlow = ({ color }: PageGlowProps) => (
    <div className={styles.glow} style={{ '--glow': color } as CSSProperties} aria-hidden="true" />
)

export default PageGlow
