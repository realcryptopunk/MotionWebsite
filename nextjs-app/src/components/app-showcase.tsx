"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { BlurFade } from "./magicui/blur-fade";
import { BorderBeam } from "./magicui/border-beam";

const screens = [
  { src: "/simulator_screenshot_8A86C8EF-C56D-48DA-889E-0F5BF9536B5A.png", alt: "Home Dashboard", label: "Dashboard" },
  { src: "/simulator_screenshot_FB4B65BB-E11C-4AE9-B4EF-E403E7E6381C.png", alt: "Course Learning Path", label: "Courses" },
  { src: "/simulator_screenshot_AFDE86FC-FD12-4198-A66D-51EE9E23FEFA.png", alt: "Paper Trading", label: "Paper Trading" },
  { src: "/simulator_screenshot_2F18D05B-E7AB-49DD-ABC0-A0A666C4E7AE.png", alt: "AI Expert Coaches", label: "AI Experts" },
  { src: "/simulator_screenshot_FBD2677B-A93C-443E-8FBE-02FE237AB73B.png", alt: "Financial Tools", label: "Tools" },
  { src: "/simulator_screenshot_02E4C22C-95F3-4378-9576-23E91B6CD4FD.png", alt: "Profile & Progress", label: "Profile" },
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
        <div className={`relative overflow-hidden rounded-[2.5rem] border-[6px] border-neutral-800 bg-black shadow-2xl ${featured ? 'glow-purple' : ''}`}>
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
    <section id="how-it-works" ref={containerRef} className="relative py-24 overflow-hidden">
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
              <span className="text-primary">Learning</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted">
              From lessons to practice tools, every feature is designed to make
              financial education engaging and effective.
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
                featured={idx === 2}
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
              <div className={`w-2 h-2 rounded-full ${idx === 2 ? 'bg-primary' : 'bg-white/30'}`} />
              <span className={`text-sm ${idx === 2 ? 'text-white font-medium' : 'text-muted'}`}>
                {screen.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
