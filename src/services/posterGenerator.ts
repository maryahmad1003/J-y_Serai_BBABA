import { TEMPLATE_CONFIG } from "@/config/template";
import type { CropAreaPixels } from "@/types";

/**
 * Charge une image et retourne une promesse résolue une fois prête.
 */
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

interface GeneratePosterParams {
  userImageSrc: string;
  croppedAreaPixels: CropAreaPixels;
}

/**
 * Génère l'affiche finale en composant :
 * 1. Le fond officiel (template) — jamais modifié
 * 2. La photo de l'utilisateur, recadrée et masquée en cercle
 * Retourne une Data URL PNG haute qualité.
 */
export async function generatePoster({
  userImageSrc,
  croppedAreaPixels,
}: GeneratePosterParams): Promise<string> {
  const { width, height, background, circle, safeInset, photoBleed } = TEMPLATE_CONFIG;

  const [templateImg, userImg] = await Promise.all([
    loadImage(background),
    loadImage(userImageSrc),
  ]);

  // Export en haute résolution (2x) pour un rendu HD
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Impossible d'initialiser le canvas.");
  }

  ctx.scale(scale, scale);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // 1. Photo utilisateur dans le cercle (dessinée AVANT le template
  //    pour que le contour officiel du cercle reste visible par-dessus)
  const radius = circle.radius - safeInset;
  const photoRadius = radius + photoBleed;

  ctx.save();
  ctx.beginPath();
  ctx.arc(circle.centerX, circle.centerY, photoRadius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  ctx.drawImage(
    userImg,
    croppedAreaPixels.x,
    croppedAreaPixels.y,
    croppedAreaPixels.width,
    croppedAreaPixels.height,
    circle.centerX - photoRadius,
    circle.centerY - photoRadius,
    photoRadius * 2,
    photoRadius * 2
  );
  ctx.restore();

  // 2. Fond officiel de l'affiche par-dessus, avec un trou circulaire
  //    pour laisser apparaître la photo (le contour du cercle appartient au template)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, width, height);
  ctx.arc(circle.centerX, circle.centerY, radius, 0, Math.PI * 2, true);
  ctx.closePath();
  ctx.clip("evenodd");
  ctx.drawImage(templateImg, 0, 0, width, height);
  ctx.restore();

  return canvas.toDataURL(TEMPLATE_CONFIG.export.mimeType, TEMPLATE_CONFIG.export.quality);
}

/**
 * Convertit une Data URL en Blob pour le partage / téléchargement.
 */
export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return res.blob();
}

/**
 * Déclenche le téléchargement du fichier PNG généré.
 */
export function downloadPoster(dataUrl: string) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = TEMPLATE_CONFIG.export.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
