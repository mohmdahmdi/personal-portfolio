import { Bricolage_Grotesque } from "next/font/google";

export const site = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fantasy",
});

export const siteFontClass = `${site.className} ${site.variable}`;
