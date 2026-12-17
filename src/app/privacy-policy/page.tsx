import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "../components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How TITO collects, uses and protects the personal information you share with us through this website.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Who we are",
    paragraphs: [
      "This Privacy Policy explains how TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman) (\"TITO\", \"we\", \"us\", \"our\"), based at B4, Lumieres Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089, India, handles personal information when you use the TITO website (tito.org.in) (the \"Website\"). For the purposes of Indian data protection law, we are the data fiduciary for the information described here.",
    ],
  },
  {
    heading: "2. Information we collect",
    paragraphs: [
      "We collect only what we need to respond to you. The Website has no sign-in or user accounts. This includes:",
    ],
    bullets: [
      "Contact form details: your full name, email address, mobile number and the message you write.",
      "Messages you send us: anything you share when you email or call us.",
      "Technical and security information: your IP address and the result of our bot-protection (Cloudflare Turnstile) check, used to keep the Website secure and to prevent spam and abuse. This is used to check the form submission and is not saved with your enquiry.",
    ],
  },
  {
    heading: "3. How we use your information",
    bullets: [
      "To read and reply to your enquiry.",
      "To send you a confirmation email that we received your enquiry.",
      "To discuss and prepare proposals for our services.",
      "To protect the Website against fraud, bots and misuse, and to fix errors.",
      "To comply with legal obligations.",
    ],
    paragraphs: [
      "We do not sell your personal information, and we do not show third-party advertising on the Website.",
    ],
  },
  {
    heading: "4. Who we share information with",
    paragraphs: [
      "We share information only with service providers who help us run the Website, and only as needed for their service. They act on our instructions and must protect the information:",
    ],
    bullets: [
      "Resend: sending the confirmation email to you and the notification email to our team.",
      "Cloudflare: bot protection and security checks on the contact form.",
      "Our hosting and database providers: running the Website and storing your enquiry.",
      "Google Maps: shown on our Contact page. Google may collect information under its own privacy policy when the map loads.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "We may also disclose information if required by law, court order or a government authority, or to protect the rights, safety and security of our users, the public or the Website. If our business is ever merged or transferred, your information may move to the new owner, who must continue to protect it under this policy.",
    ],
  },
  {
    heading: "5. Where your information is stored",
    paragraphs: [
      "Our service providers may store and process information on servers located outside India. By using the Website, you understand that your information may be transferred to and processed in those locations, and we take reasonable steps to ensure it stays protected.",
    ],
  },
  {
    heading: "6. Cookies and similar technologies",
    paragraphs: [
      "We use only the cookies and browser storage that are needed for the Website to work and to run security checks. We do not use advertising cookies. Third-party services such as Google Maps and Cloudflare Turnstile may set their own cookies under their own policies. You can clear or block cookies in your browser settings, but parts of the Website may then stop working.",
    ],
  },
  {
    heading: "7. How long we keep information",
    paragraphs: [
      "Contact form enquiries and emails are kept for as long as needed to respond and to keep records of our communication with you. When information is no longer needed, we delete it or make it anonymous.",
    ],
  },
  {
    heading: "8. Your choices and rights",
    paragraphs: ["You may ask us to:"],
    bullets: [
      "Tell you what personal information we hold about you and how it is used.",
      "Correct or update inaccurate or incomplete information.",
      "Delete your personal information, subject to information we must keep by law.",
      "Withdraw your consent for any use that relies on consent.",
      "Raise a grievance about how your information is handled.",
    ],
  },
  {
    heading: "",
    paragraphs: [
      "To use any of these rights, email us using the details in section 13. We may need to verify your identity first, and we will respond within a reasonable time.",
    ],
  },
  {
    heading: "9. Security",
    paragraphs: [
      "We use reasonable technical and organisational safeguards to protect personal information, including encrypted connections (HTTPS), access controls and bot protection on forms. No system is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "10. Children",
    paragraphs: [
      "The Website is meant for businesses and adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has sent us information, please contact us and we will delete it.",
    ],
  },
  {
    heading: "11. Third-party links",
    paragraphs: [
      "The Website may link to other websites and social media pages (for example LinkedIn, Instagram, Facebook and X). We are not responsible for the privacy practices of those sites, so please read their policies.",
    ],
  },
  {
    heading: "12. Changes to this Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. We will change the \"Last updated\" date at the top of this page. By continuing to use the Website after the changes take effect, you accept the updated policy.",
    ],
  },
  {
    heading: "13. Grievance and contact",
    paragraphs: [
      "If you have any question, request or complaint about this Privacy Policy or about your personal information, please contact our Grievance Officer using the details below. We will acknowledge your message and respond within a reasonable time. If you are not satisfied, you may complain to the Data Protection Board of India.",
    ],
    bullets: [
      "Email: info@tito.org.in",
      "Phone: +91 9499953256",
      "Address: B4, Lumieres Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089, Tamil Nadu, India",
      "Timing: Mon–Fri, 9:00 AM – 6:00 PM IST",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="15 December 2026"
      intro="Your privacy matters to us. This policy explains what information TITO collects through this website, why we collect it, who we share it with and what choices you have. By using the Website or sending us an enquiry, you agree to the practices described here."
      sections={sections}
    />
  );
}