import Infrastructure from "./client";

export const metadata = {
  title: "Manufacturing Infrastructure | kdc/one Clarion Beauty",
  description:
    "Discover Clarion's world-class contract manufacturing capabilities and the upcoming greenfield beauty packaging facility in Bhilad, Gujarat, built for global and Indian beauty brands.",
  alternates: {
    canonical: "https://www.kdconeclarion.com/infrastructure",
  },
  openGraph: {
    title: "Manufacturing Infrastructure | kdc/one Clarion Beauty",
    description:
      "A trusted contract manufacturing partner delivering high-quality, scalable and compliant solutions across personal care, beauty and cosmetics categories.",
    url: "https://www.kdconeclarion.com/infrastructure",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Manufacturing Infrastructure | kdc/one Clarion Beauty",
    description:
      "A trusted contract manufacturing partner delivering high-quality, scalable and compliant solutions across personal care, beauty and cosmetics categories.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <Infrastructure />;
}
