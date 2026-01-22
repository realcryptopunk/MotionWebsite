"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BlurFade } from "./magicui/blur-fade";
import { ShimmerButton } from "./magicui/shimmer-button";
import { AnimatedGradientText } from "./magicui/animated-gradient-text";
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
        color="#2ecc71"
        staticity={30}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center text-center">
          {/* AI Badge */}
          <BlurFade delay={0.1}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-sm text-muted">AI-Powered Analysis</span>
            </div>
          </BlurFade>

          {/* Headline */}
          <BlurFade delay={0.2}>
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
              Master Your{" "}
              <AnimatedGradientText className="font-bold">
                Golf Swing
              </AnimatedGradientText>
            </h1>
          </BlurFade>

          {/* Subtitle */}
          <BlurFade delay={0.3}>
            <p className="mb-8 max-w-2xl text-lg text-muted md:text-xl">
              Professional swing analysis powered by 3D AI, LiDAR, and Computer Vision.
              Get instant feedback and personalized drills to improve your game.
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
                Download on App Store
              </ShimmerButton>
              <button className="rounded-full border border-white/20 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/5">
                Watch Demo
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
                <div className="relative overflow-hidden rounded-[3rem] border-[8px] border-neutral-800 bg-black shadow-2xl glow-green">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 z-20 h-7 w-32 -translate-x-1/2 rounded-b-3xl bg-black" />

                  {/* Screen */}
                  <div className="relative aspect-[9/19.5] overflow-hidden">
                    <Image
                      src="/app_screenshot.png"
                      alt="SwingPro AI App Interface"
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
                    <div className="text-2xl font-bold text-primary">98%</div>
                    <div className="text-xs text-muted">Accuracy</div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  className="absolute -right-24 top-1/2 hidden lg:block"
                >
                  <div className="glass rounded-2xl p-4">
                    <div className="text-2xl font-bold text-white">50K+</div>
                    <div className="text-xs text-muted">Active Users</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
