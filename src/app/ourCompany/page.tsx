import type { Metadata } from "next";
import OurTeamSection from "../components/home/ourteam";
import OurServices from "../components/home/ourservices";
import OurExpertise from "../components/home/ourexpertise";

// TITO-03: gives /ourCompany its own title and description.
export const metadata: Metadata = {
  title: "Our Company",
  description:
    "Meet the TITO team and explore our services and technology expertise across UI/UX, web and mobile apps, cybersecurity, IoT, AI and digital marketing.",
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