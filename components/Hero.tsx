"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function Hero() {
  const [animationData, setAnimationData] = useState<object | null>(null);

  useEffect(() => {
    fetch("/lottie/hero.json", { cache: "no-store" })
      .then((res) => res.json())
      .then(setAnimationData)
      .catch(() => setAnimationData(null));
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient blobs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, #6366f1, #8b5cf6)",
          top: "10%",
          left: "20%",
        }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-10 blur-3xl"
        style={{
          background: "radial-gradient(circle, #8b5cf6, #6366f1)",
          bottom: "15%",
          right: "15%",
        }}
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: text */}
        <div className="flex flex-col justify-center text-center md:text-left order-2 md:order-1">
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-4 tracking-tight leading-[1.3] pb-4 overflow-visible bg-gradient-to-r from-primary via-accent to-accent-2 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Onur Akbaş
          </motion.h1>

          <motion.p
            className="text-accent font-mono text-lg md:text-xl font-bold mb-6 tracking-widest uppercase"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Software Enthusiast
          </motion.p>

          <motion.p
            className="text-secondary text-base md:text-lg mb-10 max-w-md mx-auto md:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Flutter ile cross-platform mobil uygulamalar geliştiriyorum.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a
              href="#projects"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-accent to-accent-2 text-white font-medium hover:opacity-90 transition-opacity"
            >
              Projeleri Gör
            </a>
            <a
              href="#contact"
              className="px-8 py-3 rounded-full border border-white/20 text-primary font-medium hover:border-accent transition-colors"
            >
              İletişim
            </a>
          </motion.div>
        </div>

        {/* Right: Lottie animation */}
        <motion.div
          className="order-1 md:order-2 flex items-center justify-center self-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="w-full max-w-sm md:max-w-md mx-auto">
            {animationData && (
              <Lottie
                animationData={animationData}
                loop
                autoplay
                rendererSettings={{ preserveAspectRatio: "xMidYMax meet" }}
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
