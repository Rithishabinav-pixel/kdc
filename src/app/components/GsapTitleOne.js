"use client"; 

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText, ScrollTrigger);

export default function GsapTitleOne({ children, className = "" }) { 

      const gsaptitleOne = useRef(null)

      useGSAP(() => {

        const split = new SplitText(gsaptitleOne.current, {
          type: "words",
        });
    
        const mm = gsap.matchMedia();
    
        mm.add("(min-width: 1200px)", () => {
    
          gsap.fromTo(
            // scrollTitleOne.current,
            split.words,
            { opacity: 0.05},
            {
              opacity: 1,
              stagger: 0.5,
              duration: 2,
              scrollTrigger: {
                trigger: gsaptitleOne.current,
                start: "top 350px",
                end: "top 40%",
                scrub: 1,
                // markers: true,
                // pin: true,
              }
            } 
          );
    
        })

        ScrollTrigger.refresh(true);
    
        return () => mm.revert();
        
      });

    return (

        <>
        
        <h2 ref={gsaptitleOne} className={className}>

            {children}

        </h2>

        </>

    )


}