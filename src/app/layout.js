
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import { Pliant } from "next/font/google";
import BootstrapClient from "./components/BootstrapClient";
import "bootstrap-icons/font/bootstrap-icons.css";
import AOSInit from "./components/AOSInit";
import Globalclient from "./Globalclient";
import Script from "next/script";

const pliant = Pliant({
  weight: ["200", "300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-pliant",
});

export const metadata = {
  metadataBase: new URL("https://www.kdconeclarion.com"),
  title: "Clarion Cosmetics",
  description: "Clarion KDC/One",
  verification: {
    google: "misMab0nYBEb1Pq3oZvbNVSdDnoVQ9vNqFS-mYuMaiA",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={pliant.variable}>
      <head>
        <BootstrapClient />
      </head>

      <body>
        <Globalclient child={children} />

        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MHLHRTZD"
          strategy="afterInteractive"
        />

        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </body>
    </html>
  );
}
