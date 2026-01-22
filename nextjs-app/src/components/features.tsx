"use client";

import { BentoCard, BentoGrid } from "./magicui/bento-grid";
import { BlurFade } from "./magicui/blur-fade";
import { Scan, Target, TrendingUp, Video, Zap } from "lucide-react";

const features = [
  {
    Icon: Scan,
    name: "3D Swing Analysis",
    description:
      "Advanced LiDAR and Computer Vision technology captures every detail of your swing in real-time 3D. Get frame-by-frame breakdown of your technique.",
    colSpan: 2,
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
    ),
  },
  {
    Icon: Target,
    name: "Handicap Tracking",
    description:
      "Monitor your handicap progression with detailed statistics. See how each practice session impacts your overall game performance.",
    colSpan: 1,
    background: (
      <div className="absolute right-4 top-4 text-6xl font-bold text-primary/10">
        13
      </div>
    ),
  },
  {
    Icon: Video,
    name: "Pro Drills Library",
    description:
      "Access hundreds of guided video drills designed by PGA professionals. Practice routines tailored to your skill level.",
    colSpan: 1,
    background: (
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/5 to-primary/10" />
    ),
  },
  {
    Icon: TrendingUp,
    name: "Progress Tracking",
    description:
      "Visualize your improvement over time with detailed charts and metrics. Track consistency, power, and accuracy across all your sessions.",
    colSpan: 2,
    background: (
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/10 to-transparent" />
    ),
  },
  {
    Icon: Zap,
    name: "Instant Feedback",
    description:
      "Receive real-time suggestions powered by AI. Our algorithms analyze thousands of pro swings to provide actionable tips instantly.",
    colSpan: 1,
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <BlurFade delay={0.1}>
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
              Your Pocket Swing Coach
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted">
              Everything you need to analyze, improve, and master your golf swing
              in one powerful app.
            </p>
          </div>
        </BlurFade>

        <BentoGrid className="lg:grid-cols-3">
          {features.map((feature, idx) => (
            <BentoCard
              key={feature.name}
              {...feature}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
