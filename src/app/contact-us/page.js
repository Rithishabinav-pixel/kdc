import ContactUs from "./client";

export const metadata = {
  title: "Contact Us | kdc/one Clarion Beauty",
  description:
    "Get in touch with kdc/one Clarion Beauty to discuss formulation, packaging and manufacturing solutions for your beauty brand. Reach our Mumbai office by phone, email or enquiry form.",
  alternates: {
    canonical: "https://www.kdconeclarion.com/contact-us",
  },
  openGraph: {
    title: "Contact Us | kdc/one Clarion Beauty",
    description:
      "Share your requirements with us, and our team will connect with you to explore the right formulation, packaging and manufacturing solutions for your brand.",
    url: "https://www.kdconeclarion.com/contact-us",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | kdc/one Clarion Beauty",
    description:
      "Share your requirements with us, and our team will connect with you to explore the right formulation, packaging and manufacturing solutions for your brand.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <ContactUs />;
}
