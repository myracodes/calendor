// Supabase refuse parfois un jeton tout juste émis ("JWT issued at future") :
// l'horloge de la base est un peu en retard sur celle du service d'auth qui a
// signé le jeton. Le même jeton passe quelques instants plus tard : on relance
// donc la requête une fois, après un court délai, plutôt que d'afficher une erreur.

const CLOCK_SKEW_ERROR = "JWT issued at future"

// Assez long pour absorber le décalage d'horloge constaté (quelques secondes au plus).
const RETRY_DELAY_MS = 2000

/** `fetch` du client Supabase, avec une seconde tentative en cas de décalage d'horloge. */
export async function fetchWithClockSkewRetry(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const response = await fetch(input, init)
  if (response.status !== 401) return response
  // clone() : le corps lu ici reste lisible par supabase-js si on renvoie cette réponse.
  const body = await response.clone().text()
  if (!body.includes(CLOCK_SKEW_ERROR)) return response
  await new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS))
  return fetch(input, init)
}
