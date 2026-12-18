import type { Metadata } from "next";
import ContactHero from "../components/contact/contacthero";
import ContactInfoSection from "../components/contact/contactinfosection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
        "Contact TITO in Chennai or Springdale, USA for UI/UX, web and mobile apps, cybersecurity, IoT, AI and digital marketing.",
  openGraph: {
    type: "website",
    siteName: "TITO IT Solutions",
    locale: "en_IN",
    url: "./",
    title: "Contact Us | TITO IT Solutions",
    description:
      "Contact TITO in Chennai or Springdale, USA for UI/UX, web and mobile apps, cybersecurity, IoT, AI and digital marketing.",
    images: [{ url: "/img/home/logo.webp", alt: "TITO logo" }],
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfoSection />
    </>
  );
}