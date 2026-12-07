
"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function AOSInit() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });

    // Wait until browser completes layout
    const timer = setTimeout(() => {
      AOS.refreshHard();
    }, 500);

    // Refresh after images load
    const handleLoad = () => {
      AOS.refreshHard();
    };

    window.addEventListener("load", handleLoad);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  // Refresh on route change
  useEffect(() => {
    const timer = setTimeout(() => {
      AOS.refreshHard();
    }, 500);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
