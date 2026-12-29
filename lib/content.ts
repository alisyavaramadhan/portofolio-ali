import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";
import {
  credentialSchema,
  experienceSchema,
  siteSchema,
  workSchema,
} from "./schema";
import type { Locale } from "./i18n";

const contentRoot = path.join(process.cwd(), "content");

function readMatter(file: string) {
  return matter(fs.readFileSync(file, "utf8"));
}

function formatIssues(
  file: string,
  issues: { path: PropertyKey[]; message: string }[],
) {
  const lines = issues
    .map((issue) => `${issue.path.join(".") || "root"}: ${issue.message}`)
    .join("\n");
  return `Invalid content in ${path.relative(process.cwd(), file)}:\n${lines}`;
}

export const getSite = cache((locale: Locale) => {
  const file = path.join(contentRoot, "pages", locale, "site.md");
  const { data } = readMatter(file);
  const parsed = siteSchema.safeParse(data);
  if (!parsed.success) throw new Error(formatIssues(file, parsed.error.issues));
  return parsed.data;
});

function workYear(year: string) {
  const match = year.match(/\d{4}/);
  return match ? Number(match[0]) : 0;
}

export const getWork = cache((locale: Locale) => {
  const dir = path.join(contentRoot, "work", locale);
  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .sort();

  return files
    .map((file) => {
      const fullPath = path.join(dir, file);
      const { data, content } = readMatter(fullPath);
      const parsed = workSchema.safeParse({ ...data, body: content });
      if (!parsed.success)
        throw new Error(formatIssues(fullPath, parsed.error.issues));
      const facts = parsed.data.facts
        .map((fact, index) => ({ fact, index }))
        .filter(({ fact }) => fact.visible !== false)
        .sort(
          (a, b) =>
            (a.fact.order ?? Number.POSITIVE_INFINITY) -
              (b.fact.order ?? Number.POSITIVE_INFINITY) ||
            a.index - b.index,
        )
        .map(({ fact }) => fact);
      return {
        ...parsed.data,
        facts,
        slug: file.replace(/\.md$/, ""),
      };
    })
    .sort(
      (a, b) =>
        workYear(a.year) - workYear(b.year) ||
        a.order - b.order ||
        a.slug.localeCompare(b.slug),
    );
});

export const getWorkItem = cache((locale: Locale, slug: string) => {
  return getWork(locale).find((item) => item.slug === slug);
});

export const getExperience = cache((locale: Locale) => {
  const dir = path.join(contentRoot, "experience", locale);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const fullPath = path.join(dir, file);
      const { data } = readMatter(fullPath);
      const parsed = experienceSchema.safeParse(data);
      if (!parsed.success)
        throw new Error(formatIssues(fullPath, parsed.error.issues));
      return parsed.data;
    })
    .sort((a, b) => a.order - b.order);
});

export const getCredentials = cache((locale: Locale) => {
  const dir = path.join(contentRoot, "credentials", locale);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const fullPath = path.join(dir, file);
      const { data } = readMatter(fullPath);
      const parsed = credentialSchema.safeParse(data);
      if (!parsed.success)
        throw new Error(formatIssues(fullPath, parsed.error.issues));
      return parsed.data;
    })
    .sort((a, b) => a.order - b.order);
});
