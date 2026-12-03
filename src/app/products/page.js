import Products from "./client";

export const metadata = {
  title: "Skincare & Haircare Formulations | kdc/one Clarion Beauty",
  description:
    "Explore advanced skincare and haircare formulation expertise, packaging innovation and market insights that bring distinctive, high-quality beauty products to India and global markets.",
  alternates: {
    canonical: "https://www.kdconeclarion.com/products",
  },
  openGraph: {
    title: "Skincare & Haircare Formulations | kdc/one Clarion Beauty",
    description:
      "Formulation. Packaging. Beauty. Connected. We bring together advanced formulation expertise, innovative packaging solutions and market insights for beauty and personal care brands.",
    url: "https://www.kdconeclarion.com/products",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Skincare & Haircare Formulations | kdc/one Clarion Beauty",
    description:
      "Formulation. Packaging. Beauty. Connected. We bring together advanced formulation expertise, innovative packaging solutions and market insights for beauty and personal care brands.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <Products />;
}
