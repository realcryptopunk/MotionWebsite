"use client";

import { BentoCard, BentoGrid } from "./magicui/bento-grid";
import { BlurFade } from "./magicui/blur-fade";
import { BookOpen, GraduationCap, Bot, Trophy, Calculator, TrendingUp } from "lucide-react";

const features = [
  {
    Icon: BookOpen,
    name: "Interactive Lessons",
    description:
      "Bite-sized lessons with engaging slide types — quick facts, quizzes, key takeaways. Learn at your own pace with content that sticks.",
    colSpan: 2,
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent" />
    ),
  },
  {
    Icon: GraduationCap,
    name: "Course Library",
    description:
      "Structured courses on investing basics, budgeting, credit building, and more. From beginner to confident.",
    colSpan: 1,
    background: (
      <div className="absolute right-4 top-4 text-5xl font-bold text-primary/10">
        50+
      </div>
    ),
  },
  {
    Icon: Bot,
    name: "AI Expert Coaches",
    description:
      "Get personalized guidance from AI specialists — Crypto Pro, Tax Pro, Investment Pro, and more. Your 24/7 financial advisors.",
    colSpan: 1,
    background: (
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/5 to-primary/10" />
    ),
  },
  {
    Icon: Trophy,
    name: "Gamification System",
    description:
      "Earn XP, collect coins, build streaks, unlock achievements, and climb leaderboards. Learning finance has never been this fun.",
    colSpan: 2,
    background: (
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/10 to-transparent" />
    ),
  },
  {
    Icon: Calculator,
    name: "Practice Tools",
    description:
      "Paper trading simulator, budget planners, FIRE calculator, and interactive exercises. Apply what you learn risk-free.",
    colSpan: 1,
    background: (
      <div className="absolute right-4 bottom-4 text-6xl text-primary/10">$</div>
    ),
  },
  {
    Icon: TrendingUp,
    name: "Progress Tracking",
    description:
      "Visual skill trees, completion tracking, and streak goals. Watch yourself grow from Financial Newbie to Money Master.",
    colSpan: 2,
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/10" />
    ),
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <BlurFade delay={0.1}>
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
              Your Pocket Finance Coach
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted">
              Everything you need to learn, practice, and master personal finance
              — all in one gamified app.
            </p>
          </div>
        </BlurFade>

        <BentoGrid className="lg:grid-cols-3">
          {features.map((feature) => (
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
