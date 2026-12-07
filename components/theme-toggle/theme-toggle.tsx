import styles from '../../styles/components/ThemeToggle.module.css'

type Props = {
    /** Descripción del botón para lectores de pantalla */
    label: string
    /** Nombre del modo claro y del oscuro, tal como se muestran en el botón */
    light: string
    dark: string
}

/*
 * Alterna entre modo claro y oscuro y guarda la elección. Igual que el botón de
 * idioma, muestra el modo actual. El tema vive en el atributo data-theme de <html>
 * (lo fija pages/_document.tsx antes de pintar), así que el texto se elige por CSS.
 */
const ThemeToggle = ({ label, light, dark }: Props) => {
    const toggle = () => {
        const root = document.documentElement
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
        root.dataset.theme = next
        try {
            localStorage.setItem('theme', next)
        } catch {
            // Sin almacenamiento (modo privado estricto): el cambio dura hasta recargar
        }
    }

    return (
        <button type="button" className={styles.toggle} onClick={toggle} aria-label={label} title={label}>
            <span className={styles.light}><i className="fa-solid fa-sun" aria-hidden="true"></i> {light}</span>
            <span className={styles.dark}><i className="fa-solid fa-moon" aria-hidden="true"></i> {dark}</span>
        </button>
    )
}

export default ThemeToggle
