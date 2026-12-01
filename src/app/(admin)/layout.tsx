import type { Metadata } from "next";
import "../../assets/css/globals.css";
import { siteFontClass } from "@/assets/fonts/site";

export const metadata: Metadata = {
  title: "Studio",
  description: "Private studio for this portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${siteFontClass} bg-ink text-paper antialiased`}>
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
