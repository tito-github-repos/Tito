import type { Metadata } from "next";

// TITO-03: gives /ourProducts its own title and description.
export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Products built by TITO across education, e-commerce and community learning, including PrelimsPass, 2212, MenmaiFoods, Saturday Workshops, Drill Daily and Do Daily.",
};

export default function OurProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}