import Home from "./client";

export const metadata = {
  title: "kdc/one Clarion Beauty | Beauty Innovation, Brought Closer to India",
  description:
    "kdc/one Clarion Beauty brings global formulation, packaging design and manufacturing expertise together with deep Indian market insight to create market-ready beauty and personal care products.",
  alternates: {
    canonical: "https://www.kdconeclarion.com/",
  },
  openGraph: {
    title: "kdc/one Clarion Beauty | Beauty Innovation, Brought Closer to India",
    description:
      "From sophisticated formulations to precision engineered cosmetics packaging, we help beauty brands create market-ready products for Indian and global markets.",
    url: "https://www.kdconeclarion.com/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "kdc/one Clarion Beauty | Beauty Innovation, Brought Closer to India",
    description:
      "From sophisticated formulations to precision engineered cosmetics packaging, we help beauty brands create market-ready products for Indian and global markets.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <Home />;
}
