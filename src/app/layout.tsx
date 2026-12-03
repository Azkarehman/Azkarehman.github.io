import type { Metadata, Viewport } from "next";
import { Lora, Newsreader } from "next/font/google";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

const text = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const description =
  "Azka Rehman's research asks what deep learning models can learn from routine medical images about conditions the scan was not acquired to measure, such as cardiovascular risk from abdominal CT and carotid atherosclerosis from chest radiographs.";

// Applies the saved or system colour theme before first paint.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1918" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
