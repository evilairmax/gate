import styles from '../../styles/components/ThemeToggle.module.css'

type Props = {
    label: string
}

/*
 * Alterna entre modo claro y oscuro y guarda la elección. El tema vive en el
 * atributo data-theme de <html> (lo fija pages/_document.tsx antes de pintar),
 * así que el icono se elige por CSS y el servidor no necesita saber el tema.
 */
const ThemeToggle = ({ label }: Props) => {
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
            <svg className={styles.moon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3a8.5 8.5 0 1 0 11.5 11.5Z" />
            </svg>
            <svg className={styles.sun} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" fill="currentColor" />
                <path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
            </svg>
        </button>
    )
}

export default ThemeToggle
