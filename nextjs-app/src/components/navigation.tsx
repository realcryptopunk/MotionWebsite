"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function Navigation() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2"
    >
      <div className="glass flex items-center gap-6 rounded-full px-4 py-2 md:px-6 md:py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/Logo.png"
            alt="Motion"
            width={120}
            height={40}
            className="h-8 w-auto md:h-10"
            priority
          />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="#features"
            className="text-sm text-muted transition-colors hover:text-white"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="text-sm text-muted transition-colors hover:text-white"
          >
            How It Works
          </Link>
        </div>

        <Link
          href="#download"
          className="ml-2 rounded-full gradient-purple px-4 py-2 text-sm font-medium text-white transition-all hover:opacity-90"
        >
          Get the App
        </Link>
      </div>
    </motion.nav>
  );
}
