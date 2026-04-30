import type { Metadata, Viewport } from "next";
import { Roboto, Battambang } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const battambang = Battambang({
  variable: "--font-battambang",
  subsets: ["khmer"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cambodian Natural Gas Corp., LTD.",
  description:
    "CNGC — Cambodia's trusted natural gas supplier. Guaranteed natural gas supply, free consultation, professional design & planning, routine inspection & maintenance.",
  icons: { icon: "/favo.ico" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#007236",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${battambang.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
