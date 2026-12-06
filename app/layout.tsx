import type { Metadata } from "next";
import { Cinzel, Inter, Pirata_One } from "next/font/google";
import { FloatingGhosts } from "@/components/FloatingGhosts";
import { GothicAudioPlayer } from "@/components/GothicAudioPlayer";
import { GraveyardBackground } from "@/components/GraveyardBackground";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const pirataOne = Pirata_One({
  weight: "400",
  variable: "--font-pirata-one",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Code Graveyard",
    template: "%s | Code Graveyard",
  },
  description:
    "A fun, shareable moonlit graveyard for a developer's abandoned GitHub projects.",
  openGraph: {
    title: "Code Graveyard",
    description:
      "A fun, shareable moonlit graveyard for a developer's abandoned GitHub projects.",
    type: "website",
    siteName: "Code Graveyard",
  },
  twitter: {
    card: "summary_large_image",
    title: "Code Graveyard",
    description:
      "A fun, shareable moonlit graveyard for a developer's abandoned GitHub projects.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${pirataOne.variable} ${cinzel.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-background text-foreground font-sans">
        <GraveyardBackground />
        <FloatingGhosts />
        <MotionProvider>
          <GothicAudioPlayer />
          <div className="flex flex-1 flex-col">{children}</div>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
