import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/global/SmoothScrollProvider";
import { Preloader } from "@/components/global/Preloader";
import { PageTransition } from "@/components/global/PageTransition";
import { CustomCursor } from "@/components/global/CustomCursor";
import { Navbar } from "@/components/global/Navbar";
import { Footer } from "@/components/global/Footer";
import { FloatingContactButton } from "@/components/global/FloatingContactButton";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BlackRock Tech — Full-Stack Engineering, UI/UX & Data Science",
  description:
    "BlackRock Tech builds full-stack web software, UI/UX design systems, applied data science & AI pipelines, cloud DevOps, and enterprise platforms—now partnered with BioClinPharm.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", sizes: "64x64", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-lime selection:text-on-lime min-h-screen flex flex-col">
        <SmoothScrollProvider>
          <Preloader />
          <PageTransition />
          <CustomCursor />
          <Navbar />
          <main className="flex-1 w-full min-w-0">{children}</main>
          <Footer />
          <FloatingContactButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
