import type { ReactNode } from "react"
import "./Alert.css"

/** danger : quelque chose ne marche pas ; warning : la page marche, en mode dégradé (données non enregistrées…). */
export type AlertVariantColor = "danger" | "warning"

interface AlertProps {
  variantColor: AlertVariantColor
  title: string
  children: ReactNode
}

export function Alert({ variantColor, title, children }: AlertProps) {
  return (
    <div className={`alert alert--${variantColor}`}>
      <p className="alert-title">{title}</p>
      <p className="alert-text">{children}</p>
    </div>
  )
}
