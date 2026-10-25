import { TEMPLATE_CONFIG } from "@/config/template";

/**
 * Retourne la position et la taille du cercle interactif en pourcentage
 * du conteneur, pour un positionnement responsive fidèle à l'affiche
 * quelle que soit la taille d'écran (le ratio de l'affiche est toujours conservé).
 */
export function getCirclePercentPosition() {
  const { width, height, circle } = TEMPLATE_CONFIG;

  return {
    leftPercent: ((circle.centerX - circle.radius) / width) * 100,
    topPercent: ((circle.centerY - circle.radius) / height) * 100,
    sizePercentOfWidth: ((circle.radius * 2) / width) * 100,
    sizePercentOfHeight: ((circle.radius * 2) / height) * 100,
  };
}

export const POSTER_ASPECT_RATIO = TEMPLATE_CONFIG.width / TEMPLATE_CONFIG.height;
