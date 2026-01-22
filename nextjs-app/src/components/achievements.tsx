"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { BlurFade } from "./magicui/blur-fade";
import { Trophy, Target, Flame, Star } from "lucide-react";

const badges = [
  { icon: Flame, name: "First Steps", desc: "Record 10 swings", color: "from-amber-500 to-orange-600" },
  { icon: Target, name: "Sharpshooter", desc: "5 perfect shots in a row", color: "from-blue-500 to-cyan-500" },
  { icon: Trophy, name: "Near Perfect", desc: "Achieve 90+ swing score", color: "from-purple-500 to-pink-500" },
  { icon: Star, name: "Rising Star", desc: "7-day practice streak", color: "from-yellow-500 to-amber-500" },
];

export function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={containerRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Phone mockups */}
          <div className="relative flex justify-center">
            <motion.div style={{ scale, opacity }} className="relative">
              {/* Background phone (gold badge) */}
              <motion.div
                initial={{ opacity: 0, x: -50, rotate: -10 }}
                whileInView={{ opacity: 1, x: 0, rotate: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="absolute -left-10 top-10 w-[220px] md:w-[260px] z-0"
              >
                <div className="relative overflow-hidden rounded-[2.5rem] border-[6px] border-neutral-800 bg-black shadow-2xl opacity-70">
                  <div className="absolute top-0 left-1/2 z-20 h-5 w-20 -translate-x-1/2 rounded-b-2xl bg-black" />
                  <div className="relative aspect-[9/19.5] overflow-hidden">
                    <Image
                      src="/IMG_4070.PNG"
                      alt="First Steps Achievement"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Foreground phone (purple badge) */}
              <motion.div
                initial={{ opacity: 0, x: 50, rotate: 10 }}
                whileInView={{ opacity: 1, x: 0, rotate: 5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative w-[240px] md:w-[280px] z-10 ml-20"
              >
                <div className="relative overflow-hidden rounded-[3rem] border-[8px] border-neutral-800 bg-black shadow-2xl glow-green">
                  <div className="absolute top-0 left-1/2 z-20 h-6 w-28 -translate-x-1/2 rounded-b-3xl bg-black" />
                  <div className="relative aspect-[9/19.5] overflow-hidden">
                    <Image
                      src="/IMG_4071.PNG"
                      alt="Near Perfect Achievement"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Floating particles */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                  className="absolute w-2 h-2 bg-primary/60 rounded-full"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${10 + Math.random() * 80}%`,
                  }}
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.6, 1, 0.6],
                  }}
                  //@ts-ignore
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Content */}
          <div>
            <BlurFade delay={0.1}>
              <span className="inline-block mb-4 text-primary text-sm font-semibold tracking-wider uppercase">
                Gamification
              </span>
            </BlurFade>

            <BlurFade delay={0.2}>
              <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
                Unlock Achievements,<br />
                <span className="text-primary">Level Up</span> Your Game
              </h2>
            </BlurFade>

            <BlurFade delay={0.3}>
              <p className="mb-10 text-lg text-muted">
                Stay motivated with badges, streaks, and milestones. Every practice
                session brings you closer to your next achievement.
              </p>
            </BlurFade>

            {/* Badge grid */}
            <div className="grid grid-cols-2 gap-4">
              {badges.map((badge, idx) => (
                <motion.div
                  key={badge.name}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + idx * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass rounded-2xl p-4 cursor-pointer group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <badge.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-1">{badge.name}</h3>
                  <p className="text-muted text-xs">{badge.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
              className="mt-8 flex gap-8"
            >
              <div>
                <div className="text-3xl font-bold text-white">50+</div>
                <div className="text-sm text-muted">Badges to earn</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">12</div>
                <div className="text-sm text-muted">Achievement tiers</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
