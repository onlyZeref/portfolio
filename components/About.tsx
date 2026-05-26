"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const technologies = [
  "Flutter", "Dart", "Firebase", "Riverpod",
  "Provider", "Bloc", "REST APIs", "SQLite",
  "Hive", "Git", "Android", "iOS",
];

export default function About() {
  return (
    <SectionWrapper id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-16 text-center">
        Hakkımda
      </h2>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Bio */}
        <div>
          <p className="text-secondary text-lg leading-relaxed mb-4">
            Merhaba! Ben <span className="text-primary font-medium">Onur Akbaş</span>,
            mobil uygulama geliştirmeye meraklı bir yazılım meraklısıyım.
          </p>
          <p className="text-secondary text-lg leading-relaxed mb-4">
            Flutter ve Dart kullanarak cross-platform mobil uygulamalar
            geliştiriyorum; hem Android hem iOS için akıcı ve modern
            arayüzler oluşturmaktan keyif alıyorum.
          </p>
          <p className="text-secondary text-lg leading-relaxed">
            Kendimi sürekli geliştiriyor, yeni Flutter paketleri ve
            state management çözümleri üzerine çalışıyorum.
          </p>
        </div>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-3">
          {technologies.map((tech, i) => (
            <motion.span
              key={tech}
              className="px-4 py-2 rounded-full bg-surface-2 border border-white/10 text-secondary font-mono text-sm hover:border-accent hover:text-primary transition-colors"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
