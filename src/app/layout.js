import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import { Pliant } from "next/font/google";
import BootstrapClient from "./components/BootstrapClient";
import "bootstrap-icons/font/bootstrap-icons.css";
import AOSInit from "./components/AOSInit";
import Globalclient from "./Globalclient";

const pliant = Pliant({
  weight: ["200", "300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-pliant",
});

export const metadata = {
  title: "Clarion Cosmetics",
  description: "Clarion KDC/One",
};

export default function RootLayout({ children }) {

  return (

    <html lang="en" className={pliant.variable}>
    
     <head>

     <BootstrapClient />

     </head>

      <body> 

       <Globalclient child={children} />
        
      </body>

    </html>

    
  );


}
