import { caseStudyRepos } from "@/content/selected";

export type ArchiveRepo = {
  name: string;
  description: string;
  html_url: string;
  language: string | null;
  pushed_at: string;
  academic: boolean;
};

type GithubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  pushed_at: string;
};

export async function getArchive(): Promise<
  { ok: true; repos: ArchiveRepo[] } | { ok: false; repos: [] }
> {
  try {
    const response = await fetch(
      "https://api.github.com/users/mohmdahmdi/repos?per_page=100&sort=pushed",
      {
        next: { revalidate: 3600 },
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "mohmdahmdi-portfolio",
        },
      },
    );
    if (!response.ok) return { ok: false, repos: [] };
    const data = (await response.json()) as GithubRepo[];
    const repos = data
      .filter((repo) => {
        if (repo.fork) return false;
        if (repo.name === "mohmdahmdi") return false;
        if (caseStudyRepos.has(repo.name)) return false;
        if (!repo.description?.trim()) return false;
        return true;
      })
      .map((repo) => ({
        name: repo.name,
        description: repo.description!.trim(),
        html_url: repo.html_url,
        language: repo.language,
        pushed_at: repo.pushed_at.slice(0, 10),
        academic: /academic/i.test(repo.description || ""),
      }));
    return { ok: true, repos };
  } catch {
    return { ok: false, repos: [] };
  }
}
