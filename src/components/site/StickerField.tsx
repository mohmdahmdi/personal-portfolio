"use client";

import { motion, useReducedMotion } from "framer-motion";

const stickers = [
  { src: "/stickers/01.png", top: "2%", left: "4%", size: 86, rotate: -10 },
  { src: "/stickers/02.png", top: "6%", left: "28%", size: 74, rotate: 8 },
  { src: "/stickers/03.png", top: "1%", right: "18%", size: 92, rotate: -6 },
  { src: "/stickers/04.png", top: "8%", right: "3%", size: 78, rotate: 12 },
  { src: "/stickers/05.png", top: "18%", left: "2%", size: 80, rotate: 6 },
  { src: "/stickers/06.png", top: "16%", left: "46%", size: 70, rotate: -14 },
  { src: "/stickers/07.png", top: "22%", right: "8%", size: 88, rotate: 4 },
  { src: "/stickers/08.png", top: "34%", left: "8%", size: 76, rotate: -8 },
  { src: "/stickers/09.png", top: "38%", right: "4%", size: 84, rotate: 11 },
  { src: "/stickers/10.png", top: "48%", left: "38%", size: 68, rotate: -5 },
  { src: "/stickers/11.png", top: "56%", left: "3%", size: 90, rotate: 9 },
  { src: "/stickers/12.png", top: "62%", right: "12%", size: 72, rotate: -12 },
  { src: "/stickers/13.png", top: "72%", left: "18%", size: 80, rotate: 7 },
  { src: "/stickers/14.png", top: "78%", right: "6%", size: 86, rotate: -7 },
  { src: "/stickers/15.png", top: "28%", left: "70%", size: 70, rotate: 15 },
  { src: "/stickers/16.png", top: "12%", left: "72%", size: 76, rotate: -9 },
];

const drift = (index: number) => {
  const x = ((index * 37) % 46) - 18;
  const y = ((index * 29) % 40) - 16;
  return { x, y };
};

const Sticker = ({
  src,
  top,
  left,
  right,
  size,
  rotate,
  index,
}: (typeof stickers)[number] & { index: number }) => {
  const reduce = useReducedMotion();
  const { x, y } = drift(index);
  const travel = 22 + (index % 6) * 4;
  const glow = 11 + (index % 5) * 2;

  if (reduce) {
    return (
      <img
        src={src}
        alt=""
        className="absolute select-none"
        style={{ top, left, right, width: size, rotate: `${rotate}deg`, opacity: 0.07 }}
      />
    );
  }

  return (
    <motion.img
      src={src}
      alt=""
      className="absolute select-none"
      style={{ top, left, right, width: size }}
      initial={{ rotate, x: 0, y: 0, opacity: 0.05, filter: "brightness(0.7)" }}
      animate={{
        x: [0, x, -x * 0.55, 0],
        y: [0, y, -y * 0.4, 0],
        opacity: [0.045, 0.1, 0.055, 0.045],
        filter: ["brightness(0.65)", "brightness(1.25)", "brightness(0.7)", "brightness(0.65)"],
      }}
      transition={{
        x: { duration: travel, repeat: Infinity, ease: "easeInOut" },
        y: { duration: travel + 4, repeat: Infinity, ease: "easeInOut" },
        opacity: { duration: glow, repeat: Infinity, ease: "easeInOut" },
        filter: { duration: glow, repeat: Infinity, ease: "easeInOut" },
      }}
    />
  );
};

const StickerField = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {stickers.map((sticker, index) => (
        <Sticker key={sticker.src} {...sticker} index={index} />
      ))}
    </div>
  );
};

export default StickerField;
