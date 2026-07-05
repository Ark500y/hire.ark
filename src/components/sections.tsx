"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { FiArrowUpRight, FiCode, FiLayers, FiZap } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-text",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          },
        }
      );
    }, textRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="py-32 relative z-10 bg-background">
      <div className="container mx-auto px-6 md:px-12" ref={textRef}>
        <div className="max-w-4xl">
          <h2 className="text-primary font-medium tracking-widest uppercase mb-6 about-text">The Vision</h2>
          <p className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight about-text mb-8">
            I don't just build websites. I craft <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">digital ecosystems</span> that elevate brands to their highest potential.
          </p>
          <p className="text-lg md:text-xl text-foreground/70 about-text max-w-2xl">
            Leveraging AI and modern frontend architecture, I deliver premium, fast, and accessible web experiences. Whether you're a startup or an established enterprise, my goal is to convert your visitors into loyal clients through unparalleled design.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-card",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
          },
        }
      );
    }, cardsRef);
    return () => ctx.revert();
  }, []);

  const services = [
    {
      title: "AI Website Design",
      desc: "Using cutting-edge AI tools to conceptualize and iterate premium designs rapidly.",
      icon: <FiZap size={32} className="text-primary" />,
    },
    {
      title: "Premium Development",
      desc: "Pixel-perfect implementation using Next.js, React, and GSAP for immersive motion.",
      icon: <FiCode size={32} className="text-primary" />,
    },
    {
      title: "UI/UX & Branding",
      desc: "Crafting a unique visual language that resonates with your target audience.",
      icon: <FiLayers size={32} className="text-primary" />,
    },
  ];

  return (
    <section id="services" className="py-32 relative z-10 bg-[#080808]">
      <div className="container mx-auto px-6 md:px-12" ref={cardsRef}>
        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-16">Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div 
              key={i} 
              className="service-card bg-[#111] border border-white/5 p-10 rounded-2xl hover:border-primary/50 transition-colors duration-500 group"
            >
              <div className="mb-8 p-4 bg-white/5 inline-block rounded-xl group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold font-heading mb-4">{service.title}</h3>
              <p className="text-foreground/60 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioSection() {
  const portfolioRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".portfolio-item").forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
            },
          }
        );
      });
    }, portfolioRef);
    return () => ctx.revert();
  }, []);

  const projects = [
    { title: "Aura FinTech", category: "Web App Design", img: "/portfolio-1.png" },
    { title: "Lumina Studio", category: "Portfolio Concept", img: "/portfolio-2.png" },
    { title: "Nexus Analytics", category: "SaaS Dashboard", img: "/portfolio-3.png" },
  ];

  return (
    <section id="portfolio" className="py-32 relative z-10 bg-background">
      <div className="container mx-auto px-6 md:px-12" ref={portfolioRef}>
        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-16">Selected Work</h2>
        <div className="flex flex-col gap-24">
          {projects.map((project, i) => (
            <div key={i} className="portfolio-item group cursor-hover">
              <div className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-8">
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold font-heading mb-2">{project.title}</h3>
                  <p className="text-primary text-lg">{project.category}</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <FiArrowUpRight size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="py-32 relative z-10 bg-[#080808]">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <h2 className="text-5xl md:text-8xl font-heading font-black mb-8 tracking-tighter">
          Ready to Elevate?
        </h2>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-16">
          Whether you need a full website redesign or a powerful new web app, let's create something that leaves a lasting impression.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
          <a 
            href="https://wa.me/923141495630" 
            target="_blank"
            className="px-8 py-4 bg-primary text-white rounded-full font-medium text-lg hover:scale-105 transition-transform cursor-hover flex items-center gap-2"
          >
            Start a Project <FiArrowUpRight />
          </a>
          <a 
            href="mailto:ark303777@gmail.com" 
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-medium text-lg hover:bg-white/10 transition-all cursor-hover"
          >
            ark303777@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
