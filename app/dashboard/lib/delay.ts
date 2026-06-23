// Simule un temps de réponse réseau (ex: API lente)
// À NE PAS MODIFIER comme demandé dans la consigne
export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
