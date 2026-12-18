import type { Metadata } from "next";

// TITO-03: gives /ourProducts its own title and description.
export const metadata: Metadata = {
  title: "Our Products",
  description:
        "Products built by TITO across education, e-commerce and community learning, including PrelimsPass, 2212, MenmaiFoods, Saturday Workshops, Drill Daily and Do Daily.",
  openGraph: {
    type: "website",
    siteName: "TITO IT Solutions",
    locale: "en_IN",
    url: "./",
    title: "Our Products | TITO IT Solutions",
    description:
      "Products built by TITO across education, e-commerce and community learning, including PrelimsPass, 2212, MenmaiFoods, Saturday Workshops, Drill Daily and Do Daily.",
    images: [{ url: "/img/home/logo.webp", alt: "TITO logo" }],
  },
};
export default function OurProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}