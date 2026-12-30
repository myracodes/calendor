import { type ReactNode, useCallback, useState } from "react"
import { Toast, type ToastAction, type ToastVariant } from "./Toast"

interface ToastState {
  // Change à chaque appel de showToast : remonte le Toast, donc relance son
  // minuteur, même si le même message est affiché deux fois de suite.
  id: number
  variant: ToastVariant
  message: string
  actions: ToastAction[]
}

/**
 * État d'un toast pour une page : `showToast` l'affiche (en remplaçant le
 * précédent), avec en option un bouton d'action
 * (« Annuler »…) ou plusieurs, `toast` est l'élément à rendre n'importe où dans
 * la page.
 */
export function useToast(): {
  toast: ReactNode
  showToast: (
    variant: ToastVariant,
    message: string,
    action?: ToastAction | ToastAction[],
  ) => void
} {
  const [state, setState] = useState<ToastState | null>(null)

  const showToast = useCallback(
    (
      variant: ToastVariant,
      message: string,
      action: ToastAction | ToastAction[] = [],
    ) => {
      setState(previous => ({
        id: (previous?.id ?? 0) + 1,
        variant,
        message,
        actions: Array.isArray(action) ? action : [action],
      }))
    },
    [],
  )

  const toast = state && (
    <Toast
      key={state.id}
      variant={state.variant}
      message={state.message}
      actions={state.actions}
      onClose={() => setState(null)}
    />
  )

  return { toast, showToast }
}
