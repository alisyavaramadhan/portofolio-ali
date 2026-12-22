import { z } from "zod";

export const scenes = ["heatmap", "waveform", "grid"] as const;
export const sceneSchema = z.enum(scenes);

export const metricSchema = z.object({
  label: z.string(),
  baseline: z.string(),
  mine: z.string(),
  delta: z.string(),
});

export const workSchema = z.object({
  title: z.string(),
  summary: z.string(),
  cover: z.string().optional(),
  sample: z.boolean().default(false),
  flagship: z.boolean().default(false),
  year: z.string(),
  role: z.string(),
  timeline: z.string(),
  stack: z.array(z.string()).min(1),
  result: z.string(),
  metrics: z.array(metricSchema).min(1),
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
  order: z.number(),
  bullets: z.array(z.string()).default([]),
});

export const credentialSchema = z.object({
  title: z.string(),
  detail: z.string(),
  year: z.string(),
  order: z.number(),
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
    primaryLabel: z.string(),
    primaryHref: z.string(),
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
  about: z.object({
    head: z.string(),
    paragraphs: z.array(z.string()).min(1),
    principles: z.array(z.string()).min(3),
  }),
  education: z.object({
    school: z.string(),
    degree: z.string(),
    period: z.string(),
    grade: z.string(),
  }),
  experience: z.object({
    head: z.string(),
    line: z.string(),
    educationHead: z.string(),
    credentialsHead: z.string(),
  }),
  contact: z.object({
    head: z.string(),
    body: z.string(),
    note: z.string(),
  }),
  footer: z.object({
    line: z.string(),
  }),
});

export type Metric = z.infer<typeof metricSchema>;
export type Work = z.infer<typeof workSchema> & { slug: string };
export type Experience = z.infer<typeof experienceSchema>;
export type Credential = z.infer<typeof credentialSchema>;
export type Site = z.infer<typeof siteSchema>;
export type Scene = z.infer<typeof sceneSchema>;
