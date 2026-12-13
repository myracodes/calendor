// Zones de vacances scolaires proposées : celles de la métropole.

export const SCHOOL_ZONES = ["A", "B", "C"] as const

export type SchoolZone = (typeof SCHOOL_ZONES)[number]

/** Zone d'un compte qui n'en a pas choisi (ou de l'app sans Supabase). */
export const DEFAULT_SCHOOL_ZONE: SchoolZone = "C"

export function isSchoolZone(value: unknown): value is SchoolZone {
  return SCHOOL_ZONES.some(zone => zone === value)
}

/** « zone C » : le nom d'une zone dans une phrase. */
export function zoneName(zone: SchoolZone): string {
  return `zone ${zone}`
}
