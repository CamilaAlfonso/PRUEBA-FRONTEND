export interface Player {
  codigo: string; // max 10, único, A-Z0-9
  nombres: string; // max 100
  camiseta?: string; // max 2 (texto)
  equipo: string; // requerido
  campeonatos?: string; // max 3 (requerido solo si equipo empieza por A/B)
}
