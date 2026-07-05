"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FiArrowDown } from "react-icons/fi";
import { Hero3D } from "./hero-3d";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        [text1Ref.current, text2Ref.current],
        { y: 100, opacity: 0, rotateX: -45 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.5, stagger: 0.2, delay: 0.5 }
      )
        .fromTo(
          descRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=1"
        )
        .fromTo(
          btnRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=0.8"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <Hero3D />
      
      <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
        <div className="perspective-1000">
          <h1 
            ref={text1Ref} 
            className="text-5xl md:text-7xl lg:text-9xl font-heading font-black tracking-tighter leading-none mb-2"
          >
            AI WEB
          </h1>
        </div>
        <div className="perspective-1000">
          <h1 
            ref={text2Ref} 
            className="text-5xl md:text-7xl lg:text-9xl font-heading font-black tracking-tighter leading-none mb-8 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"
          >
            DESIGNER
          </h1>
        </div>
        
        <p 
          ref={descRef}
          className="max-w-2xl text-lg md:text-xl text-foreground/80 mb-12"
        >
          I craft ultra-premium, interactive digital experiences that build trust instantly and convert visitors into paying clients.
        </p>
        
        <div ref={btnRef} className="flex flex-col sm:flex-row gap-6 items-center">
          <a 
            href="#portfolio" 
            className="px-8 py-4 bg-white text-black rounded-full font-medium text-lg hover:scale-105 transition-transform cursor-hover"
          >
            View My Work
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-medium text-lg hover:bg-white/10 transition-all cursor-hover"
          >
            Let's Talk
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <FiArrowDown size={32} />
      </div>
    </section>
  );
}
