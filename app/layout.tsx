import type { Metadata, Viewport } from "next";
import { Silkscreen } from "next/font/google";
import { GAME_TITLE } from "@/lib/config";
import "./globals.css";

// Teks isi, tombol, angka, dan tulisan kanvas memakai huruf bawaan sistem (--font-teks di
// globals.css) supaya mudah dibaca. Huruf piksel hanya untuk judul besar:
// Silkscreen (OFL) — tidak dipreload.
const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pixel-judul",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: GAME_TITLE,
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "64x64", type: "image/x-icon" },
      // Ikon besar (192/512) cukup di manifest & apple-touch: browser tidak perlu
      // mengunduh 430 KB ikon saat halaman pertama dibuka (D-28).
      { url: "/assets/ui/icon-64.png?v=2", sizes: "64x64", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/assets/ui/icon-192.png?v=2",
  },
  appleWebApp: {
    capable: true,
    title: GAME_TITLE,
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#3250bb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={silkscreen.variable}
    >
      <body>{children}</body>
    </html>
  );
}
