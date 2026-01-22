"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { BlurFade } from "./magicui/blur-fade";
import { Check, TrendingUp, BarChart3 } from "lucide-react";

const metrics = [
  { label: "Kinetic Sequence", value: "769%", comparison: "better than average" },
  { label: "Spine Angle", value: "211%", comparison: "better than average" },
  { label: "Hip Clearance", value: "148%", comparison: "more than tour avg" },
];

export function SwingAnalysis() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const leftX = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const rightX = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={containerRef} className="relative py-24 overflow-hidden bg-gradient-to-b from-transparent via-card/30 to-transparent">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <BlurFade delay={0.1}>
            <span className="inline-block mb-4 text-primary text-sm font-semibold tracking-wider uppercase">
              Deep Analysis
            </span>
          </BlurFade>
          <BlurFade delay={0.2}>
            <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
              Know Your <span className="text-primary">Superpowers</span>
            </h2>
          </BlurFade>
          <BlurFade delay={0.3}>
            <p className="mx-auto max-w-2xl text-lg text-muted">
              Detailed breakdown of what makes your swing unique and areas where
              you can improve to match tour-level performance.
            </p>
          </BlurFade>
        </div>

        {/* Phone mockups side by side */}
        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {/* Left phone - Overview */}
          <motion.div
            style={{ x: leftX }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-[240px] md:w-[280px]">
              {/* Score highlight */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -top-8 left-1/2 -translate-x-1/2 z-20"
              >
                <div className="glass rounded-full px-6 py-2 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                  <span className="text-white font-semibold">72 - Good</span>
                </div>
              </motion.div>

              <div className="relative overflow-hidden rounded-[3rem] border-[8px] border-neutral-800 bg-black shadow-2xl">
                <div className="absolute top-0 left-1/2 z-20 h-7 w-32 -translate-x-1/2 rounded-b-3xl bg-black" />
                <div className="relative aspect-[9/19.5] overflow-hidden">
                  <Image
                    src="/IMG_4073.PNG"
                    alt="Swing Analysis Overview"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="text-center mt-4 text-muted text-sm"
            >
              Overall Analysis
            </motion.p>
          </motion.div>

          {/* Center metrics */}
          <div className="hidden lg:flex flex-col gap-4 py-8">
            {metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + idx * 0.15 }}
                className="glass rounded-2xl p-4 min-w-[200px]"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Check className="w-4 h-4 text-primary" />
                  <span className="text-white font-medium text-sm">{metric.label}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-primary">{metric.value}</span>
                  <span className="text-xs text-muted">{metric.comparison}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right phone - Detail view */}
          <motion.div
            style={{ x: rightX }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-[240px] md:w-[280px]">
              <div className="relative overflow-hidden rounded-[3rem] border-[8px] border-neutral-800 bg-black shadow-2xl glow-green">
                <div className="absolute top-0 left-1/2 z-20 h-7 w-32 -translate-x-1/2 rounded-b-3xl bg-black" />
                <div className="relative aspect-[9/19.5] overflow-hidden">
                  <Image
                    src="/IMG_4074.PNG"
                    alt="Detailed Metrics View"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Floating comparison */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="absolute -right-4 top-1/2 -translate-y-1/2 glass rounded-2xl p-3"
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-xs text-white">vs Tour Pro</span>
                </div>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
              className="text-center mt-4 text-muted text-sm"
            >
              Detailed Breakdown
            </motion.p>
          </motion.div>
        </div>

        {/* Mobile metrics (shown on smaller screens) */}
        <div className="lg:hidden mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="glass rounded-2xl p-4 text-center"
            >
              <span className="text-white font-medium text-sm block mb-1">{metric.label}</span>
              <span className="text-2xl font-bold text-primary">{metric.value}</span>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="text-center mt-16"
        >
          <p className="text-muted mb-4">Compare your swing against 10,000+ tour professional recordings</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 text-sm">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className="text-white">Instant comparison</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-primary" />
              <span className="text-white">Coaching tips included</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
