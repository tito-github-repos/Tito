import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply when you use the TITO website and send us an enquiry.",
};

const sections: LegalSection[] = [
  {
    heading: "Acceptance of these terms",
    paragraphs: [
      "By using this website you agree to these terms. If you do not agree, please do not use the site.",
    ],
  },
  {
    heading: "About us",
    paragraphs: [
      "This website is operated by TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman) (\"TITO\"), B4, Lumieres Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089, India. We provide IT services including UI/UX design, web and mobile applications, cybersecurity, IoT, AI and digital marketing.",
    ],
  },
  {
    heading: "Using the website",
    paragraphs: ["You agree that you will not:"],
    bullets: [
      "use the site for anything unlawful or harmful;",
      "try to gain unauthorised access to the site, its servers or other users' data;",
      "send spam, malware or misleading information through our forms;",
      "copy, scrape or resell the site's content without our written permission.",
    ],
  },
  {
    heading: "Enquiries and quotes",
    paragraphs: [
      "Sending an enquiry does not create a contract. Our services are provided under a separate written agreement or proposal that we both accept. Information on this site about services and products is general and may change.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "The site's design, text, logos, images and code belong to TITO or its licensors and are protected by law. Client project names and logos shown on the site belong to their respective owners.",
    ],
  },
  {
    heading: "Third-party links and services",
    paragraphs: [
      "The site links to third-party websites and uses third-party services such as Google Maps. We do not control them and are not responsible for their content or practices.",
    ],
  },
  {
    heading: "Disclaimer",
    paragraphs: [
      "The site is provided \"as is\". We try to keep it accurate and available, but we do not promise that it will be error-free or uninterrupted.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the extent permitted by law, TITO is not liable for any indirect or consequential loss arising from your use of this website. Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    heading: "Privacy",
    paragraphs: [
      "How we handle your personal data is explained in our Privacy Policy at /privacy-policy.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of India. Courts in Chennai, Tamil Nadu have jurisdiction over any dispute.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may update these terms from time to time. Continued use of the site after a change means you accept the updated terms.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "Questions about these terms: info@tito.org.in or +91 9499953256.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="15 December 2026"
      intro="These terms apply when you use the TITO website and send us an enquiry."
      sections={sections}
    />
  );
}