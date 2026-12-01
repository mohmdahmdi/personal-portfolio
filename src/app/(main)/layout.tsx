import type { Metadata } from "next";
import "../../assets/css/globals.css";
import Navbar from "../../components/navbar/navbar";
import SiteFooter from "../../components/site/SiteFooter";
import StickerField from "@/components/site/StickerField";
import { siteFontClass } from "@/assets/fonts/site";

export const metadata: Metadata = {
  title: {
    default: "Mohamad Ahmadi",
    template: "%s — Mohamad Ahmadi",
  },
  description:
    "Front-end developer. Selected work across data, sound, and small systems, plus a quiet archive of public repositories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${siteFontClass} bg-ink text-paper antialiased`}>
        <div className="isolate">
          <StickerField />
          <div className="grain" aria-hidden="true" />
          <Navbar />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
