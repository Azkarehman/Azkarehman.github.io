import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-source-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const description =
  "Azka Rehman's research asks what deep learning models can learn from routine medical images about conditions the scan was not acquired to measure, such as cardiovascular risk from abdominal CT and carotid atherosclerosis from chest radiographs.";

export const metadata: Metadata = {
  metadataBase: new URL("https://azkarehman.github.io"),
  title: "Azka Rehman",
  description,
  authors: [{ name: "Azka Rehman" }],
  openGraph: {
    title: "Azka Rehman",
    description,
    url: "https://azkarehman.github.io/",
    siteName: "Azka Rehman",
    type: "profile",
  },
};

export const viewport: Viewport = {
  themeColor: "#fcfbf8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
