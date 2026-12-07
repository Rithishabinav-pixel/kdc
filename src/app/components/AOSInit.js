
"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { usePathname } from "next/navigation";

export default function AOSInit() {
  const pathname = usePathname();

  useEffect(() => {
    let refreshTimer;
    let frameId;

    const refreshAOS = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        AOS.refreshHard();
      });
    };

    AOS.init({
      duration: 1000,
      once: false,
      offset:100,
      disableMutationObserver: true,
    });

    refreshAOS();

    const handleLoad = () => {
      refreshAOS();
    };

    const handleResize = () => {
      refreshAOS();
    };

    window.addEventListener("load", handleLoad);
    window.addEventListener("resize", handleResize);

    if (document.readyState === "complete") {
      refreshAOS();
    }

    refreshTimer = setTimeout(refreshAOS, 1000);

    return () => {
      clearTimeout(refreshTimer);
      cancelAnimationFrame(frameId);
      window.removeEventListener("load", handleLoad);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      AOS.refreshHard();
    });

    const timer = setTimeout(() => {
      AOS.refreshHard();
    }, 500);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
