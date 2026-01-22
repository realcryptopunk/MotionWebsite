"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { BlurFade } from "./magicui/blur-fade";
import { MessageCircle, Lightbulb, Zap } from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Natural Conversations",
    description: "Ask anything about your swing, technique, or strategy in plain English."
  },
  {
    icon: Lightbulb,
    title: "Daily Tips",
    description: "Get personalized tips based on your recent sessions and improvement areas."
  },
  {
    icon: Zap,
    title: "Quick Actions",
    description: "One-tap access to swing tips, slice fixes, and pre-shot routines."
  }
];

export function AICaddie() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -5]);

  return (
    <section ref={containerRef} className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <BlurFade delay={0.1}>
              <span className="inline-block mb-4 text-primary text-sm font-semibold tracking-wider uppercase">
                AI Assistant
              </span>
            </BlurFade>

            <BlurFade delay={0.2}>
              <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
                Meet <span className="text-primary">Caddie</span>,<br />
                Your AI Golf Buddy
              </h2>
            </BlurFade>

            <BlurFade delay={0.3}>
              <p className="mb-10 text-lg text-muted">
                An intelligent assistant that understands your game and provides
                real-time guidance to help you play your best golf.
              </p>
            </BlurFade>

            <div className="space-y-6">
              {features.map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + idx * 0.15, duration: 0.5 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                    <p className="text-muted text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Chat bubbles animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              {["Swing tips", "Fix my slice", "Pre-shot routine"].map((chip, idx) => (
                <motion.span
                  key={chip}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 + idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white cursor-pointer hover:bg-white/10 transition-colors"
                >
                  {chip}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Phone mockup */}
          <div className="order-1 lg:order-2 flex justify-center">
            <motion.div
              style={{ y, rotate }}
              className="relative"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="relative w-[280px] md:w-[320px]"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 blur-3xl bg-primary/20 rounded-full scale-150" />

                {/* Phone */}
                <div className="relative overflow-hidden rounded-[3rem] border-[8px] border-neutral-800 bg-black shadow-2xl">
                  <div className="absolute top-0 left-1/2 z-20 h-7 w-32 -translate-x-1/2 rounded-b-3xl bg-black" />
                  <div className="relative aspect-[9/19.5] overflow-hidden">
                    <Image
                      src="/IMG_4072.PNG"
                      alt="AI Caddie Interface"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Floating message bubbles */}
                <motion.div
                  initial={{ opacity: 0, x: 30, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="absolute -right-4 top-1/3 glass rounded-2xl p-3 max-w-[160px]"
                >
                  <p className="text-xs text-white">Keep your head still during backswing!</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -30, y: -20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute -left-8 bottom-1/3 glass rounded-2xl p-3"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-primary text-lg">+15%</span>
                    <span className="text-xs text-muted">accuracy</span>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
