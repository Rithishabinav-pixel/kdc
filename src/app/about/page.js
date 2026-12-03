import About from "./client";

export const metadata = {
  title: "About Us | kdc/one Clarion Beauty - Two Legacies, One Future in Beauty",
  description:
    "kdc/one and Clarion have joined forces, combining global innovation and packaging expertise with decades of Indian manufacturing excellence to create new possibilities for beauty brands.",
  alternates: {
    canonical: "https://www.kdconeclarion.com/about",
  },
  openGraph: {
    title: "About Us | kdc/one Clarion Beauty - Two Legacies, One Future in Beauty",
    description:
      "Built on complementary strengths in formulation, product development, packaging design and manufacturing, this partnership creates new possibilities for beauty and personal care brands.",
    url: "https://www.kdconeclarion.com/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | kdc/one Clarion Beauty - Two Legacies, One Future in Beauty",
    description:
      "Built on complementary strengths in formulation, product development, packaging design and manufacturing, this partnership creates new possibilities for beauty and personal care brands.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <About />;
}
