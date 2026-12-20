import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Empty strings coming from the CMS are treated as "not filled in".
const optional = z
  .string()
  .optional()
  .nullable()
  .transform((v) => (v && v.trim() !== '' ? v.trim() : undefined));

const infos = defineCollection({
  loader: glob({ pattern: '*.yml', base: './src/content/infos' }),
  schema: z.object({
    nom: z.string(),
    accroche: z.string(),
    saison: z.string(),
    presentation: z.string(),
    commune: z.string(),
    siege: z.string(),
    email: optional,
    telephone: optional,
    whatsapp: optional,
    instagram: optional,
    facebook: optional,
    adhesion: z.string(),
    lieux: z
      .array(
        z.object({
          nom: z.string(),
          adresse: z.string(),
          precision: optional,
        }),
      )
      .default([]),
    don_texte: optional,
    iban: optional,
    bic: optional,
    galerie: z
      .array(z.object({ photo: z.string(), legende: optional }))
      .nullable()
      .default([])
      .transform((g) => g ?? []),
    rna: z.string(),
    date_declaration: z.coerce.date(),
    directeur_publication: optional,
  }),
});

const activites = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/activites' }),
  schema: z.object({
    titre: z.string(),
    famille: z.enum(['bien-etre', 'plein-air']),
    resume: z.string(),
    quand: optional,
    lieu: optional,
    intervenant: optional,
    tarif: optional,
    photo: optional,
    illustration: z.enum(['tai-chi', 'qi-gong', 'relaxation', 'randonnee', 'nautique']).optional().nullable(),
    ordre: z.number().default(50),
    publie: z.boolean().default(true),
  }),
});

const rendezVous = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/rendez-vous' }),
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    heure: optional,
    lieu: optional,
    resume: optional,
    affiche: optional,
    annule: z.boolean().default(false),
    a_confirmer: z.boolean().default(false),
    publie: z.boolean().default(true),
  }),
});

const partenaires = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/partenaires' }),
  schema: z.object({
    nom: z.string(),
    contribution: optional,
    lien: optional,
    logo: optional,
    ordre: z.number().default(100),
    publie: z.boolean().default(true),
  }),
});

export const collections = { infos, activites, 'rendez-vous': rendezVous, partenaires };
