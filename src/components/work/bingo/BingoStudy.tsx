"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Cell = { label: string; body: string } | null;

const card: Cell[] = [
  { label: "Room", body: "A game belongs to a room, and the room carries the timer." },
  { label: "Timer", body: "Each turn waits, then the next number is due." },
  { label: "Numbers", body: "Called numbers are stored on the game as it runs." },
  { label: "Full card", body: "One winner covers the whole card." },
  { label: "Line", body: "Another winner only needs a line." },
  { label: "Cards", body: "The server can generate bingo cards before a room opens." },
  { label: "Split", body: "Cards can be divided and handed out as separate seats." },
  null,
  { label: "Socket", body: "Gorilla WebSockets keep the people in a room on the same draw." },
  { label: "Zarinpal", body: "Payments come in through Zarinpal and land as transactions." },
  { label: "SMS", body: "A message can leave the server when the game needs a phone." },
  { label: "JWT", body: "Sessions are signed, so a player is the same person next request." },
  { label: "Server", body: "The process listens on port 8080." },
  { label: "MySQL", body: "Rooms, games, users, and payments sit in MySQL." },
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];

const numbers = [7, 19, 28, 33, 41, 56, 62, 70, 4, 15, 22, 48];

const BingoStudy = () => {
  const reduce = useReducedMotion();
  const [called, setCalled] = useState(reduce ? card.length - 1 : 0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setCalled((current) => (current + 1) % card.length);
    }, 1600);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const active = card[called];

  const named = card.flatMap((cell, index) => (cell ? [{ ...cell, index }] : []));

  return (
    <div>
      <ul className="space-y-2 sm:hidden">
        {named.map((cell) => (
          <li key={cell.label}>
            <button
              type="button"
              onClick={() => setCalled(cell.index)}
              className={`flex min-h-11 w-full items-center justify-between border px-4 text-left text-sm ${
                called === cell.index ? "border-copper bg-copper/15" : "border-white/10 text-mist"
              }`}
            >
              {cell.index === 12 ? "Server :8080" : cell.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="hidden grid-cols-5 gap-2 sm:grid">
        {card.map((cell, index) => {
          const isCenter = index === 12;
          const isOn = index <= called || reduce;
          const number = numbers[index % numbers.length];
          return (
            <button
              key={index}
              type="button"
              onClick={() => setCalled(index)}
              className={`flex aspect-square items-center justify-center border p-1 text-center text-[10px] leading-tight sm:text-xs ${
                isCenter
                  ? "border-copper bg-copper text-ink"
                  : isOn
                    ? "border-copper/50 bg-copper/15 text-paper"
                    : "border-white/10 text-mist"
              }`}
            >
              {isCenter ? ":8080" : cell ? cell.label : number}
            </button>
          );
        })}
      </div>
      <div className="mt-6 min-h-24 border border-white/10 p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
          {active ? active.label : `Number ${numbers[called % numbers.length]}`}
        </p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-mist">
          {active
            ? active.body
            : "A called number. The squares with names are the parts of the server."}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <a className="underline decoration-copper/70 underline-offset-4 hover:text-copper" href="https://github.com/mohmdahmdi/bingo-front">
          bingo-front
        </a>
        <a className="underline decoration-copper/70 underline-offset-4 hover:text-copper" href="https://github.com/mohmdahmdi/bongp_admin">
          bongp_admin
        </a>
      </div>
    </div>
  );
};

export default BingoStudy;
