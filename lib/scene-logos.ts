import type { Experience, Site } from "./schema";

export function sceneLogos(site: Site, jobs: Experience[]) {
  // Sequence: UNESA, Camel LAB, SMK Negeri 2 Surabaya, then Mcflyon.
  // Extra logos added via the CMS append after these and are deduped.
  const candidates = [
    site.education[0]?.logo,
    jobs[0]?.logo,
    site.education[1]?.logo,
    jobs[1]?.logo,
    ...site.education.map((entry) => entry.logo),
    ...jobs.map((job) => job.logo),
  ];
  return [
    ...new Set(candidates.filter((logo): logo is string => Boolean(logo))),
  ];
}
