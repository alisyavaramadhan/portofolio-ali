import { z } from "zod";

export const scenes = ["heatmap", "waveform", "grid"] as const;
export const sceneSchema = z.enum(scenes);

export const factSchema = z.object({
  label: z.string(),
  value: z.string(),
  visible: z.boolean().default(true),
  order: z.number().optional(),
});

export const galleryItemSchema = z.object({
  image: z.string(),
  alt: z.string().optional(),
  caption: z.string().optional(),
});

export const projectTypes = ["client", "course", "school", "personal"] as const;
export const projectTypeSchema = z.enum(projectTypes);

export const frameSchema = z.object({
  kicker: z.string().optional(),
  meta: z.string().optional(),
  title: z.string().optional(),
  label: z.string().optional(),
});

export const workSchema = z.object({
  title: z.string(),
  summary: z.string(),
  cover: z.string().optional(),
  frame: frameSchema
    .nullish()
    .transform((value) => value ?? {}),
  sample: z.boolean().default(false),
  flagship: z.boolean().default(false),
  year: z.string(),
  role: z.string(),
  timeline: z.string(),
  stack: z.array(z.string()).min(1),
  result: z.string(),
  facts: z.array(factSchema).default([]),
  problem: z.string().optional(),
  teamSize: z.string().optional(),
  contribution: z.string().optional(),
  solution: z.string().optional(),
  projectType: projectTypeSchema.optional(),
  gallery: z.array(galleryItemSchema).default([]),
  video: z.string().optional(),
  repo: z.string().optional(),
  demo: z.string().optional(),
  order: z.number(),
  scene: sceneSchema.default("heatmap"),
  sceneCaption: z.string().optional(),
  body: z.string(),
});

export const experienceSchema = z.object({
  org: z.string(),
  role: z.string(),
  period: z.string(),
  location: z.string(),
  logo: z.string().optional(),
  order: z.number(),
  description: z.string().optional(),
  bullets: z.array(z.string()).default([]),
  results: z.array(z.string()).default([]),
});

export const credentialSchema = z.object({
  title: z.string(),
  detail: z.string(),
  year: z.string(),
  url: z.string().optional(),
  certificateNumber: z.string().optional(),
  order: z.number(),
});

export const organizationSchema = z.object({
  name: z.string(),
  role: z.string(),
  period: z.string(),
  description: z.string().optional(),
  url: z.string().optional(),
});

export const siteSchema = z.object({
  name: z.string(),
  role: z.string(),
  metaDescription: z.string(),
  email: z.string(),
  github: z.string(),
  linkedin: z.string(),
  cv: z.string(),
  hero: z.object({
    headline: z.string(),
    sentence: z.string(),
    secondaryLabel: z.string(),
    secondaryHref: z.string(),
    facts: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .length(3),
  }),
  work: z.object({
    head: z.string(),
    line: z.string(),
    note: z.string(),
  }),
  capabilities: z.object({
    head: z.string(),
    line: z.string(),
    items: z
      .array(
        z.object({
          name: z.string(),
          body: z.string(),
          evidence: z.string(),
        }),
      )
      .length(4),
  }),
  skills: z
    .object({
      head: z.string(),
      line: z.string().optional(),
      groups: z
        .array(
          z.object({
            name: z.string(),
            items: z.array(z.string()).default([]),
          }),
        )
        .default([]),
    })
    .optional(),
  about: z.object({
    head: z.string(),
    paragraphs: z.array(z.string()).min(1),
    principles: z.array(z.string()).min(3),
  }),
  education: z
    .array(
      z.object({
        school: z.string(),
        degree: z.string(),
        period: z.string(),
        grade: z.string().optional(),
        logo: z.string().optional(),
      }),
    )
    .min(1),
  experience: z.object({
    head: z.string(),
    line: z.string(),
    educationHead: z.string(),
    credentialsHead: z.string(),
    organizationsHead: z.string().optional(),
  }),
  organizations: z.array(organizationSchema).default([]),
  contact: z.object({
    head: z.string(),
    body: z.string(),
    note: z.string(),
  }),
  footer: z.object({
    line: z.string(),
  }),
});

export type Fact = z.infer<typeof factSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type ProjectType = z.infer<typeof projectTypeSchema>;
export type WorkFrame = z.infer<typeof frameSchema>;
export type Work = z.infer<typeof workSchema> & { slug: string };
export type Experience = z.infer<typeof experienceSchema>;
export type Credential = z.infer<typeof credentialSchema>;
export type Organization = z.infer<typeof organizationSchema>;
export type Site = z.infer<typeof siteSchema>;
export type Scene = z.infer<typeof sceneSchema>;
