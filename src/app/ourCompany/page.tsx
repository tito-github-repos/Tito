import type { Metadata } from "next";
import OurTeamSection from "../components/home/ourteam";
import OurServices from "../components/home/ourservices";
import OurExpertise from "../components/home/ourexpertise";

// TITO-03: gives /ourCompany its own title and description.
export const metadata: Metadata = {
  title: "Our Company",
  description:
        "Meet the TITO team and explore our services and technology expertise across UI/UX, web and mobile apps, cybersecurity, IoT, AI and digital marketing.",
  openGraph: {
    type: "website",
    siteName: "TITO IT Solutions",
    locale: "en_IN",
    url: "./",
    title: "Our Company | TITO IT Solutions",
    description:
      "Meet the TITO team and explore our services and technology expertise across UI/UX, web and mobile apps, cybersecurity, IoT, AI and digital marketing.",
    images: [{ url: "/img/home/logo.webp", alt: "TITO logo" }],
  },
};

export default function Home() {
  return (
    <>
      <OurServices />
      <OurTeamSection />
      <OurExpertise />
    </>
  );
}