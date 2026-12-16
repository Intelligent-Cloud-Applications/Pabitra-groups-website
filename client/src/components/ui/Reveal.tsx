import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  duration?: number;
  yOffset?: number;
}

export function Reveal({ children, delay = 0, className = "", duration = 0.8, yOffset = 40 }: RevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    let mm = gsap.matchMedia();

    // Standard animation for users without reduced motion preference
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: yOffset },
        {
          opacity: 1,
          y: 0,
          duration: duration,
          delay: delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%", 
            toggleActions: "play none none none", // Only play once
          },
        }
      );
    });

    // Fallback for users preferring reduced motion
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(containerRef.current, { opacity: 1, y: 0 });
    });

    return () => mm.revert();
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
