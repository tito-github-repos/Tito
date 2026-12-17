import type { Metadata } from "next";
import ContactHero from "../components/contact/contacthero";
import ContactInfoSection from "../components/contact/contactinfosection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact TITO in Chennai or Springdale, USA for UI/UX, web and mobile apps, cybersecurity, IoT, AI and digital marketing.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfoSection />
    </>
  );
}