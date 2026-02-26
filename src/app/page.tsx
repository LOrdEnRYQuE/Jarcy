"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import ShadeSelector from "@/components/brand/ShadeSelector";

export default function Home() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.9]);
  const productY = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <main className="relative bg-cream text-ink overflow-hidden">
      {/* Immersive Background Fragments */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          style={{ opacity: useTransform(scrollYProgress, [0, 0.5], [0.1, 0.3]) }}
          className="absolute -top-20 -left-20 w-[60vw] h-[60vw] opacity-10"
        >
          <Image
            src="/assets/brand/jarcy_macro_swirl.png"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            priority={true} // Essential for LCP above fold
            className="object-cover rounded-full grayscale"
          />
        </motion.div>
      </div>

      {/* Hero Section */}
      <section ref={targetRef} className="relative h-[130vh] w-full">
        <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row items-center justify-between px-8 md:px-24 overflow-hidden">
          
          {/* Left: Typography & CTA */}
          <motion.div 
            style={{ opacity, scale }}
            className="relative z-20 w-full md:w-1/2 flex flex-col items-center md:items-start justify-center text-center md:text-left pt-32 md:pt-0"
          >
            <h1 className="text-[12vw] md:text-[8vw] leading-[0.85] font-display uppercase tracking-tighter text-ink drop-shadow-2xl">
              JARCY<br />
              <span className="text-gold">LIP OIL</span>
            </h1>
            <p className="mt-8 mb-12 text-lg md:text-xl font-medium tracking-wide uppercase text-ink/60">
              Effortless Luxury for your lips
            </p>
            <div className="flex flex-col md:flex-row items-center gap-6 mt-2">
              <Link
                href="/shop"
                className="px-10 py-4 md:px-12 bg-ink text-cream text-sm md:text-base font-bold uppercase tracking-tighter hover:bg-gold hover:text-ink transition-all duration-500 transform hover:scale-105 active:scale-95 drop-shadow-[0_0_30px_rgba(201,169,110,0.3)]"
              >
                Shop Lip Oils
              </Link>
              <Link
                href="/shop"
                className="text-[10px] uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity text-ink flex items-center gap-2"
              >
                Explore Collection &rarr;
              </Link>
            </div>
          </motion.div>

          {/* Right: Floating Product Render */}
          <motion.div 
            style={{ y: productY }}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-1/2 md:top-0 -translate-y-1/2 md:translate-y-0 right-[-10%] md:right-0 z-10 w-[120%] md:w-1/2 md:relative h-full flex justify-center items-center pointer-events-none opacity-20 md:opacity-100"
          >
            <div className="relative w-[500px] h-[700px] md:w-[600px] md:h-[800px]">
              <Image
                src="/assets/brand/jarcy_lipstick.png"
                alt="Jarcy Lip Oil Bottle"
                fill
                priority={true} // Essential for LCP above fold
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.8)]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Infinite Marquee Slideshow */}
      <section className="relative w-full py-4 bg-cream overflow-hidden border-y border-ink/10 z-20">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }} 
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          className="flex gap-4 w-[200%]"
        >
          {/* Duplicate loop to make the marquee seamless */}
          {[1, 2].map((set) => (
            <div key={set} className="flex gap-4 w-1/2">
               <div className="relative h-[25vh] md:h-[35vh] aspect-4/3 shrink-0">
                 <Image src="/assets/brand/jarcy_skin_glow.png" alt="Skin glow" fill sizes="(max-width: 768px) 50vw, 25vw" loading="lazy" className="object-cover" />
               </div>
               <div className="relative h-[25vh] md:h-[35vh] aspect-3/4 shrink-0">
                 <Image src="/assets/brand/jarcy-image1.png" alt="Editorial" fill sizes="(max-width: 768px) 50vw, 25vw" loading="lazy" className="object-cover" />
               </div>
               <div className="relative h-[25vh] md:h-[35vh] aspect-video shrink-0">
                 <Image src="/assets/brand/jarcy_image2.png" alt="Detail" fill sizes="(max-width: 768px) 50vw, 25vw" loading="lazy" className="object-cover" />
               </div>
               <div className="relative h-[25vh] md:h-[35vh] aspect-4/3 shrink-0">
                 <Image src="/assets/brand/jarcy_glossy_peach-tinted-lips.png" alt="Lips" fill sizes="(max-width: 768px) 50vw, 25vw" loading="lazy" className="object-cover" />
               </div>
               <div className="relative h-[25vh] md:h-[35vh] aspect-4/5 shrink-0">
                 <Image src="/assets/brand/jarcy-multi.png" alt="Multi" fill sizes="(max-width: 768px) 50vw, 25vw" loading="lazy" className="object-cover" />
               </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Story Section */}
      <section id="story" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="container mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ scale: 1.2, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative aspect-square w-full"
          >
            <Image
              src="/assets/brand/jarcy_glossy_peach-tinted-lips.png"
              alt="Lip Oil Glow"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
              className="object-cover rounded-sm grayscale-[0.2] hover:grayscale-0 transition-all duration-1000 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            />
          </motion.div>
          
          <div className="space-y-8">
            <h2 className="text-6xl md:text-8xl leading-none font-display">THE<br />GLASS<br />FINISH</h2>
            <p className="text-xl opacity-80 max-w-sm text-ink/60">
              Jarcy isn&rsquo;t just shine. It&rsquo;s an architecture of hydration. High-viscosity botanical oils create a reflective barrier that transforms skin texture instantly.
            </p>
            <div className="flex gap-4 items-center">
              <div className="grow-0 shrink-0 basis-auto w-12 h-px bg-gold"></div>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-ink/60">Dermatologically Engineered</p>
            </div>
          </div>
        </div>
        
        {/* Floating Decorative Text */}
        <div className="absolute top-1/2 -right-40 transform -translate-y-1/2 rotate-90 text-[20vh] font-display text-ink opacity-[0.03] select-none pointer-events-none tracking-tighter whitespace-nowrap">
          EFFORTLESS LUXURY
        </div>
      </section>

      {/* Shade Selection Section */}
      <div id="shades">
        <ShadeSelector />
      </div>

      {/* Editorial Gallery Section */}
      <section className="relative w-full py-32 bg-cream text-ink overflow-hidden">
        <div className="container mx-auto px-8">
          <div className="mb-20 flex flex-col md:flex-row items-baseline justify-between">
            <h2 className="text-4xl md:text-6xl font-display tracking-tighter">THE EDITORIAL</h2>
            <p className="mt-4 md:mt-0 text-ink/60 tracking-widest uppercase text-xs font-bold">Curated aesthetics for the modern minimalist</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {/* Image 1: Large portrait */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="md:col-span-5 relative aspect-3/4 w-full group overflow-hidden"
            >
              <Image src="/assets/brand/jarcy-image1.png" alt="Jarcy Editorial 1" fill sizes="(max-width: 768px) 100vw, 50vw" loading="lazy" className="object-cover transform group-hover:scale-105 transition-transform duration-1000" />
            </motion.div>

            {/* Images 2 & 3: Stacked */}
            <div className="md:col-span-7 flex flex-col gap-8 md:gap-12 justify-between">
              <motion.div 
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                className="relative aspect-video w-full md:w-5/6 ml-auto group overflow-hidden"
              >
                <Image src="/assets/brand/jarcy_image2.png" alt="Jarcy Editorial 2" fill sizes="(max-width: 768px) 100vw, 60vw" loading="lazy" className="object-cover transform group-hover:scale-105 transition-transform duration-1000" />
              </motion.div>

              <div className="flex gap-8 md:gap-12 h-full">
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                  className="relative aspect-square w-1/2 group overflow-hidden"
                >
                  <Image src="/assets/brand/jarcy-image3-mocha.png" alt="Mocha detail" fill sizes="(max-width: 768px) 50vw, 30vw" loading="lazy" className="object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                  className="relative aspect-4/5 w-1/2 group overflow-hidden self-end"
                >
                  <Image src="/assets/brand/jarcy-multi.png" alt="The collection" fill sizes="(max-width: 768px) 50vw, 30vw" loading="lazy" className="object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                </motion.div>
              </div>
            </div>
          </div>
          
          {/* Final large wide shot */}
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="mt-8 md:mt-12 relative aspect-21/9 w-full group overflow-hidden"
          >
             <Image src="/assets/brand/jarcy-image4-mocha.png" alt="Mocha Editorial Wide" fill sizes="100vw" loading="lazy" className="object-cover transform group-hover:scale-105 transition-transform duration-1000" />
          </motion.div>

        </div>
      </section>

      {/* Quote Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center p-8 overflow-hidden bg-cream">
        {/* Background Showcase Image */}
        <div className="absolute inset-0 z-0 opacity-20 hover:opacity-40 transition-opacity duration-1000">
           <Image 
             src="/assets/brand/jarcy-multiple.png"
             alt="The Collection"
             fill
             sizes="100vw"
             loading="lazy"
             className="object-cover object-top"
           />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl max-w-4xl text-ink tracking-tight leading-tight drop-shadow-xl font-display"
          >
            &ldquo;A new dimension of gloss. It feels like silk and looks like liquid glass.&rdquo;
          </motion.p>
          <span className="mt-12 text-sm uppercase tracking-widest font-bold text-gold">&mdash; VOGUE EDITORIAL</span>
        </div>
      </section>

    </main>
  );
}
