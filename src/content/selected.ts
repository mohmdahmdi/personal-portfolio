export type Motif = "grid" | "split" | "card" | "wave";

export type SelectedWork = {
  slug: string;
  title: string;
  kicker: string;
  line: string;
  repo: string;
  year: string;
  motif: Motif;
  status: string;
};

export const selected: SelectedWork[] = [
  {
    slug: "data-hot",
    title: "DataHot",
    kicker: "In progress",
    line: "Datasets, community contributed and versioned like code.",
    repo: "https://github.com/mohmdahmdi/data-hot",
    year: "2026",
    motif: "grid",
    status: "Still being built.",
  },
  {
    slug: "janus",
    title: "Janus",
    kicker: "Study",
    line: "A version-control sketch with two faces.",
    repo: "https://github.com/mohmdahmdi/Janus",
    year: "2025",
    motif: "split",
    status:
      "A weekend sketch: five commands, commits named by time. Not a replacement for Git.",
  },
  {
    slug: "bingo-back",
    title: "Bingo",
    kicker: "Server",
    line: "Rooms, called numbers, and two ways to win.",
    repo: "https://github.com/mohmdahmdi/bingo_back",
    year: "2025",
    motif: "card",
    status: "A game server, not a deployed table.",
  },
  {
    slug: "nava",
    title: "Nava",
    kicker: "In the studio",
    line: "Listeners choose the next audiobook, and how it is told.",
    repo: "https://github.com/my-very-true-company/audiobook-platform",
    year: "2026",
    motif: "wave",
    status: "Not publicly launched.",
  },
];

export const caseStudyRepos = new Set(["data-hot", "Janus", "bingo_back"]);
