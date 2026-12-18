import type { Metadata } from "next";

// TITO-03: gives /ourProjects its own title and description.
export const metadata: Metadata = {
  title: "Enterprise Solutions",
  description:
        "Client projects delivered by TITO across manufacturing, banking, AI, cloud and cybersecurity for clients in India and the US.",
  openGraph: {
    type: "website",
    siteName: "TITO IT Solutions",
    locale: "en_IN",
    url: "./",
    title: "Enterprise Solutions | TITO IT Solutions",
    description:
      "Client projects delivered by TITO across manufacturing, banking, AI, cloud and cybersecurity for clients in India and the US.",
    images: [{ url: "/img/home/logo.webp", alt: "TITO logo" }],
  },
};
// TITO-11: on the Home page the projects heading is now an H2. On this
// standalone page there is no hero, so this invisible H1 keeps one H1 on
// the page without changing how it looks.
const srOnly: React.CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};

export default function OurProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <h1 style={srOnly}>Our Enterprise Solutions</h1>
      {children}
    </>
  );
}