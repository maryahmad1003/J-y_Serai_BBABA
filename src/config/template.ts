/**
 * Configuration centrale du template de l'affiche.
 * Toutes les coordonnées de génération sont définies ici.
 * Aucune coordonnée ne doit être codée en dur ailleurs dans l'application.
 */

export const TEMPLATE_CONFIG = {
  /** Image de fond officielle (affiche complète, non modifiable) */
  background: "/assets/affiche-personnalisee.png",

  /** Dimensions natives de l'image de fond (px) */
  width: 387,
  height: 691,

  /** Zone circulaire réservée à la photo de l'utilisateur (coordonnées en px, base = width/height ci-dessus) */
  circle: {
    centerX: 193,
    centerY: 326,
    radius: 84,
  },

  /** La photo remplit le cercle sans marge blanche */
  safeInset: 0,
  /** Petit débord sous le contour pour masquer les franges dues au recadrage (px) */
  photoBleed: 2,

  /** Qualité d'export du PNG final */
  export: {
    mimeType: "image/png" as const,
    quality: 1,
    fileName: "ziarra_mame_asta_ndianka.png",
  },
} as const;

export const EVENT_INFO = {
  editionLabel: "22ème édition",
  editionTitle: "ziarra dédiée à Mame Astou Ndianka",
  eventName: "mere de notre guide sprituelle",
  eventNameSecondary: "kaolack",
  date: "12 decembre",
  location: "kaolack",
  time: "",
  ctaText: "J'y serai",
  contactPhones: ["785423763", "775795596", "774572659"],
  organizer: "Medina Baye Kaolack",
} as const;

/** Coordonnées relatives (en % de la largeur/hauteur du cercle) utilisées par le recadreur */
export const CROPPER_CONFIG = {
  cropShape: "round" as const,
  minZoom: 1,
  maxZoom: 3,
  zoomStep: 0.05,
  aspect: 1,
};

export const WHATSAPP_SHARE = {
  baseUrl: "https://wa.me/",
  defaultMessage: `Je serai présent(e) à la ${EVENT_INFO.editionLabel} ${EVENT_INFO.eventName} à ${EVENT_INFO.location} ! 🎉`,
};
