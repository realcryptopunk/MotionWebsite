"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BlurFade } from "./magicui/blur-fade";

export function Community() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L35 15L30 25L25 15Z' fill='%23A96BFF' fill-opacity='0.1'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <BlurFade delay={0.1}>
            <span className="inline-block mb-4 text-secondary text-sm font-semibold tracking-wider uppercase">
              Join the Movement
            </span>
          </BlurFade>
          <BlurFade delay={0.2}>
            <h2 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl mb-6">
              Not Wall Street.{" "}
              <span className="gradient-text">Your Street.</span>
            </h2>
          </BlurFade>
          <BlurFade delay={0.3}>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Financial freedom isn&apos;t just for the suits. Motion is building a
              movement for everyone ready to take control of their money.
            </p>
          </BlurFade>
        </div>

        {/* Image Grid */}
        <div className="grid md:grid-cols-3 gap-6 items-center">
          {/* Left - Lifestyle Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotate: -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: -3 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl group"
          >
            <Image
              src="/Asset 26.png"
              alt="Motion Community"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, type: "spring" }}
              className="absolute top-4 right-4"
            >
              <Image
                src="/Effecta.png"
                alt="Motion Badge"
                width={60}
                height={60}
                className="drop-shadow-xl"
              />
            </motion.div>
          </motion.div>

          {/* Center - Main Feature */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative aspect-[3/4] md:aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl glow-purple group"
          >
            <Image
              src="/Asset 21.png"
              alt="Mega Freedom - Motion Community"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </motion.div>

          {/* Right - Your Street Poster */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 3 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl group"
          >
            <Image
              src="/Asset 25.png"
              alt="Not Wall Street, Your Street"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Holographic Sticker */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -15 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -15 }}
              viewport={{ once: true }}
              transition={{ delay: 1, type: "spring" }}
              className="absolute bottom-4 left-4"
            >
              <Image
                src="/bulbfish_holo_sticker_generator 1.png"
                alt="Motion Holographic Badge"
                width={70}
                height={70}
                className="drop-shadow-xl"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Stats/Trust */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center gap-12 md:gap-16"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">50K+</div>
            <div className="text-muted">Users Learning</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">4.9</div>
            <div className="text-muted">App Store Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-secondary mb-2">1M+</div>
            <div className="text-muted">Lessons Completed</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
