import type { Metadata } from "next";
import "./globals.css";
import Footer from "./components/footer/page";
import Header from "./components/header/page";
import ScrollToTop from "./components/scrolltotop";
import DisableCopy from "./components/DisableCopy";

// Change this if the live domain is different (e.g. https://www.tito.org.in)
const SITE_URL = "https://tito.org.in";

const TITLE = "TITO IT Solutions | Chennai";
const DESCRIPTION =
  "TITO is a Chennai-based IT company offering UI/UX design, web and mobile app development, cybersecurity, IoT, AI and digital marketing.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    // Pages that export their own `title` become "Page name | TITO IT Solutions"
    template: "%s | TITO IT Solutions",
  },
  description: DESCRIPTION,
  // "./" resolves to each page's own URL, so every page gets its own canonical
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "TITO IT Solutions",
    title: TITLE,
    description: DESCRIPTION,
    url: "./",
    locale: "en_IN",
    images: [{ url: "/img/home/logo.webp", alt: "TITO logo" }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/img/home/logo.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <DisableCopy />
        <Header />
        <main>{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
