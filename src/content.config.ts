import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projets = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      type: z.string(),
      supports: z.string(),
      outils: z.string(),
      annee: z.number(),
      ordre: z.number(),
      resume: z.string(),
      // Paragraphe affiché à côté de la boîte sur l'accueil
      accueil: z.string(),
      // Couleurs du projet : fond, texte posé dessus, bout des allumettes
      fond: z.string(),
      encre: z.string(),
      allumette: z.string(),
      etiquette: image(),
      // Le premier visuel sert aussi de couverture sur l'accueil
      visuels: z
        .array(z.object({ image: image(), alt: z.string(), video: z.string().optional() }))
        .min(1),
    }),
});

export const collections = { projets };
