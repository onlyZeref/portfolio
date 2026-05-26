"use client";

import { motion } from "framer-motion";

export default function Hero() {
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
      <div className="relative z-10 text-center px-6">
        <motion.p
          className="text-accent font-mono text-sm mb-4 tracking-widest uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Merhaba, ben
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl font-bold text-primary mb-4 tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Onur Akbaş
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-secondary mb-10 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Software Developer
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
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
    </section>
  );
}
