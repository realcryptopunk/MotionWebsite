"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { BlurFade } from "./magicui/blur-fade";
import { Trophy, Target, Flame, Star, Zap, TrendingUp } from "lucide-react";

const badges = [
  { icon: Flame, name: "Hot Streak", desc: "7-day learning streak", color: "from-orange-500 to-red-600" },
  { icon: Target, name: "Goal Setter", desc: "Complete 10 lessons", color: "from-blue-500 to-cyan-500" },
  { icon: Trophy, name: "Money Master", desc: "Finish your first course", color: "from-purple-500 to-pink-500" },
  { icon: Star, name: "Rising Star", desc: "Earn 1,000 XP", color: "from-yellow-500 to-amber-500" },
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
          {/* Phone mockup */}
          <div className="relative flex justify-center">
            <motion.div style={{ scale, opacity }} className="relative">
              {/* Main phone */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative w-[260px] md:w-[300px]"
              >
                <div className="relative overflow-hidden rounded-[3rem] border-[8px] border-neutral-800 bg-black shadow-2xl glow-purple">
                  <div className="absolute top-0 left-1/2 z-20 h-6 w-28 -translate-x-1/2 rounded-b-3xl bg-black" />
                  <div className="relative aspect-[9/19.5] overflow-hidden">
                    <Image
                      src="/simulator_screenshot_02E4C22C-95F3-4378-9576-23E91B6CD4FD.png"
                      alt="Profile and Progress"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Floating stats */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -left-16 top-1/4 glass rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                    <Flame className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-white">7</div>
                    <div className="text-xs text-muted">Day Streak</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -right-12 top-1/2 glass rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-primary">2,450</div>
                    <div className="text-xs text-muted">Total XP</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -right-8 bottom-1/4 glass rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-secondary">Lvl 5</div>
                    <div className="text-xs text-muted">Money Pro</div>
                  </div>
                </div>
              </motion.div>

              {/* Holographic Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
                className="absolute -left-20 bottom-8"
              >
                <Image
                  src="/bulbfish_holo_sticker_generator.png"
                  alt="Verified Badge"
                  width={90}
                  height={90}
                  className="drop-shadow-2xl hover:scale-110 transition-transform cursor-pointer"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Content */}
          <div>
            <BlurFade delay={0.1}>
              <span className="inline-block mb-4 text-secondary text-sm font-semibold tracking-wider uppercase">
                Gamification
              </span>
            </BlurFade>

            <BlurFade delay={0.2}>
              <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
                Earn Rewards,<br />
                <span className="text-primary">Level Up</span> Your Skills
              </h2>
            </BlurFade>

            <BlurFade delay={0.3}>
              <p className="mb-10 text-lg text-muted">
                Stay motivated with XP, coins, streaks, and achievements. Every lesson
                brings you closer to becoming a financial pro.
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
                <div className="text-3xl font-bold text-primary">10</div>
                <div className="text-sm text-muted">Skill levels</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">$10K</div>
                <div className="text-sm text-muted">Virtual coins</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
