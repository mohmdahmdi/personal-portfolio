import { Blog } from "@/interfaces/blog";

export const blogs: Blog[] = [
  {
    id: 1,
    title: "Datasets, versioned like code",
    description: `A registry instead of another shared folder
DataHot is a place to publish a dataset, keep each upload as a version, and collect new rows without emailing a spreadsheet around.
## What the product actually holds
A dataset has a license, a schema, and versions stored as Parquet. CSV and JSON uploads are converted. A public form can map onto those columns, and every submission waits in a review queue.
## What is still unfinished
Lineage is on the page and not built yet. The portfolio shows the landing, a dataset, and the review queue with labeled sample rows, not a live registry.
## Why it is worth keeping
The interesting part is the order of the work: create, version, collect, review. The file is not the product. The decision to publish is.`,
    author: "Mohamad Ahmadi",
    date: new Date("2026-03-12"),
  },
  {
    id: 2,
    title: "A weekend sketch called Janus",
    description: `Two faces, one folder
Janus is a small C program that keeps a history of a folder. It is a sketch from a weekend, not a replacement for Git.
## The commands
The surface is short: \`init\`, \`add\`, \`commit\`, \`log\`, and \`status\`. A commit writes objects under \`.janus\`, and the commit id is the unix time of that moment.
## What the page shows
The case study is a replay of those commands. It is a picture of the idea, not a running binary. I left the rough edges out of the public page on purpose.
## What I would do next
A real content hash, a working status, and a history that can move backward. Until then it stays labeled as a sketch.`,
    author: "Mohamad Ahmadi",
    date: new Date("2026-02-02"),
  },
  {
    id: 3,
    title: "How a book becomes a voice",
    description: `نوا is a path, not a catalog
The audiobook platform treats a book and an edition as different things. Listeners ask for a book, the community argues about how it should sound, and a few narrator seats open for that edition.
## The order of the work
Demand, direction, casting, selection, production, then listening. Rights have to be cleared before a public edition exists. The player is a night screen: scrub, skip, speed, and sleep.
## What the portfolio shows
The home, a book page, and the player, rebuilt with sample copy. The product is not publicly launched, so none of those screens talk to the real API.
## The part I care about
A rating belongs to an edition, not to the book. That one distinction keeps the catalog honest.`,
    author: "Mohamad Ahmadi",
    date: new Date("2026-01-18"),
  },
  {
    id: 4,
    title: "A bingo table that stays on the server",
    description: `The room is the product
bingo_back is a Go game server. Rooms, a timer, called numbers, and two kinds of winner: a full card and a line. Cards are generated on the server.
## What sits beside it
A player client and an admin panel live in companion repos. Payments are wired toward Zarinpal, and the socket is how a room stays in sync.
## What the page is
A 5 by 5 card you can read, including the center cell, plus the pieces around a room. It is a game server, not a deployed table you can join from this site.
## A small honesty
The interesting engineering is the room, not the card graphic. The graphic is only there so the rules are visible.`,
    author: "Mohamad Ahmadi",
    date: new Date("2025-11-04"),
  },
];
