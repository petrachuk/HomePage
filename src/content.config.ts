import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const experience = defineCollection({
  loader: glob({ pattern: '*/*.md', base: 'src/content/experience' }),
  schema: z.object({
    // Explicit, not inferred from filename or the loader's generated id —
    // validate-content.mjs asserts en.md -> 'en', ru.md -> 'ru'.
    locale: z.enum(['en', 'ru']),
    title: z.string(),
    // e.g. "Senior .NET Developer" under "Team Lead". Null for the roles that
    // have no second line.
    subtitle: z.string().nullable(),
    organization: z.object({
      // Locale-specific display name, exactly as it appears in the source
      // heading (RU sometimes uses a shortened Russian form).
      name: z.string(),
      url: z.string().url(),
    }),
    // Year-only, matching source granularity — no invented month/day precision.
    dateStart: z.string().regex(/^\d{4}$/),
    // null = ongoing; the "Present"/"по наст. время" label is a rendering
    // concern for later milestones, not stored as content.
    dateEnd: z.string().regex(/^\d{4}$/).nullable(),
    tags: z.array(z.string()),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*/*.md', base: 'src/content/projects' }),
  schema: z
    .object({
      locale: z.enum(['en', 'ru']),
      title: z.string(),
      // A project has a repository link, a product site link, or no link.
      repoUrl: z.string().url().optional(),
      siteUrl: z.string().url().optional(),
      tags: z.array(z.string()),
      // Position on the page.
      order: z.number().int().min(1).max(3),
    })
    .refine((data) => !(data.repoUrl && data.siteUrl), {
      message: 'Set at most one of repoUrl and siteUrl',
    }),
});

export const collections = { experience, projects };
