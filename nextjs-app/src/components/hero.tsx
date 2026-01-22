"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BlurFade } from "./magicui/blur-fade";
import { ShimmerButton } from "./magicui/shimmer-button";
import { BorderBeam } from "./magicui/border-beam";
import { Particles } from "./magicui/particles";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 pb-20">
      {/* Background Effects */}
      <div className="gradient-radial absolute inset-0" />
      <Particles
        className="absolute inset-0"
        quantity={80}
        color="#A96BFF"
        staticity={30}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <BlurFade delay={0.1}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-sm text-muted">Financial Literacy, Gamified</span>
            </div>
          </BlurFade>

          {/* Headline */}
          <BlurFade delay={0.2}>
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
              Master Money Skills.{" "}
              <span className="gradient-text">
                Level Up Your Financial Life.
              </span>
            </h1>
          </BlurFade>

          {/* Subtitle */}
          <BlurFade delay={0.3}>
            <p className="mb-8 max-w-2xl text-lg text-muted md:text-xl">
              Bite-sized lessons, daily streaks, and real-world rewards to transform
              your financial future. Learn budgeting, investing, and more — the fun way.
            </p>
          </BlurFade>

          {/* CTA Buttons */}
          <BlurFade delay={0.4}>
            <div className="flex flex-col gap-4 sm:flex-row">
              <ShimmerButton className="px-8 py-4 text-lg font-semibold">
                <svg
                  className="mr-2 h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Download for iOS
              </ShimmerButton>
              <button className="flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/5">
                <svg
                  className="mr-2 h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893 2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198 2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658l10.937 6.333-2.302 2.302-8.635-8.635z" />
                </svg>
                Get for Android
              </button>
            </div>
          </BlurFade>

          {/* Phone Mockup */}
          <BlurFade delay={0.5}>
            <motion.div
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
              className="relative mt-16"
            >
              {/* Phone Frame */}
              <div className="relative mx-auto w-[280px] md:w-[320px]">
                <div className="relative overflow-hidden rounded-[3rem] border-[8px] border-neutral-800 bg-black shadow-2xl glow-purple">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 z-20 h-7 w-32 -translate-x-1/2 rounded-b-3xl bg-black" />

                  {/* Screen */}
                  <div className="relative aspect-[9/19.5] overflow-hidden">
                    <Image
                      src="/simulator_screenshot_A5474323-5005-4190-A541-73BD5E2DE2E3.png"
                      alt="Motion App - Welcome Screen"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* Border Beam Effect */}
                  <BorderBeam size={300} duration={12} delay={0} />
                </div>

                {/* Floating Stats Cards */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                  className="absolute -left-20 top-1/4 hidden lg:block"
                >
                  <div className="glass rounded-2xl p-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🔥</span>
                      <div>
                        <div className="text-2xl font-bold text-primary">7 Day</div>
                        <div className="text-xs text-muted">Streak</div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  className="absolute -right-24 top-1/2 hidden lg:block"
                >
                  <div className="glass rounded-2xl p-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">⚡</span>
                      <div>
                        <div className="text-2xl font-bold text-white">2,450</div>
                        <div className="text-xs text-muted">XP Earned</div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.4 }}
                  className="absolute -right-16 bottom-1/4 hidden lg:block"
                >
                  <div className="glass rounded-2xl p-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">🪙</span>
                      <div>
                        <div className="text-2xl font-bold text-primary">$10K</div>
                        <div className="text-xs text-muted">Virtual Cash</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Floating Holographic Stickers */}
              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: -12 }}
                transition={{ duration: 0.6, delay: 1.6, type: "spring" }}
                className="absolute -left-32 -bottom-8 hidden lg:block"
              >
                <Image
                  src="/bulbfish_holo_sticker_generator.png"
                  alt="Motion Valid Badge"
                  width={100}
                  height={100}
                  className="drop-shadow-2xl hover:scale-110 transition-transform cursor-pointer"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: 15 }}
                transition={{ duration: 0.6, delay: 1.8, type: "spring" }}
                className="absolute -right-28 -bottom-4 hidden lg:block"
              >
                <Image
                  src="/bulbfish_holo_sticker_generator1233.png"
                  alt="Freedom Badge"
                  width={80}
                  height={80}
                  className="drop-shadow-2xl hover:scale-110 transition-transform cursor-pointer"
                />
              </motion.div>
            </motion.div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
