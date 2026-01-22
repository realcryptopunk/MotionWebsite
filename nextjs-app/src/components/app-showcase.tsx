"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { BlurFade } from "./magicui/blur-fade";
import { BorderBeam } from "./magicui/border-beam";

const screens = [
  { src: "/app_screenshot.png", alt: "Home Dashboard", label: "Dashboard" },
  { src: "/IMG_4073.PNG", alt: "Swing Analysis", label: "Analysis" },
  { src: "/IMG_4072.PNG", alt: "AI Caddie", label: "AI Caddie" },
  { src: "/IMG_4074.PNG", alt: "Detailed Metrics", label: "Metrics" },
  { src: "/IMG_4070.PNG", alt: "Achievements", label: "Rewards" },
];

function PhoneMockup({
  src,
  alt,
  delay = 0,
  featured = false
}: {
  src: string;
  alt: string;
  delay?: number;
  featured?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`relative flex-shrink-0 ${featured ? 'z-10' : 'z-0'}`}
    >
      <div className={`relative ${featured ? 'w-[260px] md:w-[300px]' : 'w-[200px] md:w-[240px] opacity-60 hover:opacity-100 transition-opacity'}`}>
        <div className={`relative overflow-hidden rounded-[2.5rem] border-[6px] border-neutral-800 bg-black shadow-2xl ${featured ? 'glow-green' : ''}`}>
          {/* Notch */}
          <div className="absolute top-0 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-black" />

          {/* Screen */}
          <div className="relative aspect-[9/19.5] overflow-hidden">
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover"
            />
          </div>

          {featured && <BorderBeam size={250} duration={10} />}
        </div>
      </div>
    </motion.div>
  );
}

export function AppShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section ref={containerRef} className="relative py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <BlurFade delay={0.1}>
          <div className="mb-16 text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block mb-4 text-primary text-sm font-semibold tracking-wider uppercase"
            >
              App Experience
            </motion.span>
            <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
              Every Screen, Crafted for{" "}
              <span className="text-primary">Performance</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted">
              A seamless experience from swing capture to detailed analysis,
              all designed to help you improve faster.
            </p>
          </div>
        </BlurFade>

        {/* Scrolling phones container */}
        <motion.div style={{ x }} className="relative">
          <div className="flex items-center justify-center gap-6 md:gap-10">
            {screens.map((screen, idx) => (
              <PhoneMockup
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
                delay={idx * 0.15}
                featured={idx === 1}
              />
            ))}
          </div>
        </motion.div>

        {/* Screen labels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="flex justify-center gap-8 mt-12 flex-wrap"
        >
          {screens.map((screen, idx) => (
            <motion.div
              key={screen.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 + idx * 0.1 }}
              className="flex items-center gap-2"
            >
              <div className={`w-2 h-2 rounded-full ${idx === 1 ? 'bg-primary' : 'bg-white/30'}`} />
              <span className={`text-sm ${idx === 1 ? 'text-white font-medium' : 'text-muted'}`}>
                {screen.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
