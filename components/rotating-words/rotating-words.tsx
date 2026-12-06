import { useEffect, useState, useSyncExternalStore } from 'react'
import styles from '../../styles/components/RotatingWords.module.css'

type Props = {
    words: string[],
    className?: string
}

const TYPE_MS = 85
const DELETE_MS = 45
const HOLD_MS = 2200
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

const subscribeReducedMotion = (onChange: () => void) => {
    const query = window.matchMedia(REDUCED_MOTION)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
}
const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches

/**
 * Efecto máquina de escribir: escribe cada palabra, la mantiene un momento,
 * la borra y pasa a la siguiente. En servidor y con "reducir movimiento"
 * muestra solo la primera palabra, sin animar.
 */
const RotatingWords = ({ words, className }: Props) => {
    const [index, setIndex] = useState(0)
    const [length, setLength] = useState(words[0]?.length ?? 0)
    const [deleting, setDeleting] = useState(false)
    // En el servidor se asume "reducir movimiento" para renderizar la primera palabra quieta
    const reduceMotion = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => true)
    const animate = !reduceMotion && words.length > 1

    useEffect(() => {
        if (!animate) return
        const word = words[index]
        let delay = deleting ? DELETE_MS : TYPE_MS
        if (!deleting && length === word.length) delay = HOLD_MS

        const timer = setTimeout(() => {
            if (!deleting && length === word.length) {
                setDeleting(true)
            } else if (deleting && length === 0) {
                setDeleting(false)
                setIndex((index + 1) % words.length)
            } else {
                setLength(length + (deleting ? -1 : 1))
            }
        }, delay)
        return () => clearTimeout(timer)
    }, [animate, deleting, index, length, words])

    return (
        <span className={`${styles.wrapper} ${className ?? ''}`}>
            {/* Los lectores de pantalla leen la lista completa una sola vez */}
            <span className={styles.srOnly}>{words.join(', ')}</span>
            {/* Copias invisibles de todas las palabras: reservan el alto y ancho de la más
                larga para que el texto de alrededor no salte mientras se escribe */}
            {words.map((word) => (
                <span key={word} className={styles.ghost} aria-hidden="true">{word}<i className={styles.cursor} /></span>
            ))}
            <span className={styles.typed} aria-hidden="true">
                {words[index].slice(0, length)}
                <i className={styles.cursor} />
            </span>
        </span>
    )
}

export default RotatingWords
