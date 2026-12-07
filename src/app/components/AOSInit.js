"use client";

import { useEffect, useLayoutEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { usePathname } from "next/navigation";

export default function AOSInit() {


  const pathname = usePathname();


useLayoutEffect(() => {
  const timer = setTimeout(() => {
    AOS.init({
      duration: 1000,
      once: false,
    });

    AOS.refreshHard();
  }, 1000);

  return () => clearTimeout(timer);
}, [pathname]);


  // const timer = setTimeout(()=>{

  //   useLayoutEffect(() => {
  //     AOS.init({
  //       duration: 1000,
  //       once: false,
  //     });
  //   }, []);
  
  //   useLayoutEffect(()=>{
  //     AOS.refresh();
  //   },[pathname])
  
  //   return null;

  // }, 1000)


  
}