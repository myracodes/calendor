import { useRef } from "react"

// Délai maximal entre deux touchers pour former un double-toucher.
const DOUBLE_TAP_MAX_DELAY_MS = 400

/**
 * Appelle `onDoubleTap` au double-clic (souris) ou double-toucher (doigt).
 * Les deux sont comptés à la main depuis `onClick` : l'évènement `dblclick`
 * n'est pas fiable au doigt (iOS Safari). À combiner avec
 * `touch-action: manipulation` sur l'élément, sinon iOS zoome au lieu de
 * transmettre le second toucher.
 */
export function useDoubleTap(onDoubleTap: () => void): { onClick: () => void } {
  const lastTapAt = useRef(0)

  return {
    onClick: () => {
      const now = Date.now()
      if (now - lastTapAt.current <= DOUBLE_TAP_MAX_DELAY_MS) {
        lastTapAt.current = 0
        onDoubleTap()
      } else {
        lastTapAt.current = now
      }
    },
  }
}
