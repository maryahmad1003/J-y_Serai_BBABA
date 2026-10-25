# Magal Juddu — Affiche interactive « J’y serai »

Application Next.js qui affiche l’affiche fournie telle quelle. Les visiteurs peuvent ajouter leur photo dans le cercle, la recadrer, puis télécharger ou partager le résultat.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Fonctionnement

1. `public/assets/poster-accueil.png` est l’image originale de l’affiche. Elle est affichée sans retouche.
2. Le cercle gris et le bouton « Cliquez pour insérer » sont une zone interactive posée au-dessus du cercle blanc de l’affiche.
3. La photo choisie est recadrée dans la modale React Easy Crop.
4. `posterGenerator.ts` place la photo recadrée dans le cercle et exporte l’affiche en PNG HD.
5. L’utilisateur peut télécharger l’image ou la partager sur WhatsApp.

## Configuration

Les dimensions de l’affiche, le centre et le rayon du cercle photo sont définis dans `src/config/template.ts`.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Canvas API · React Easy Crop · Framer Motion · Zustand · Lucide React · Sonner
