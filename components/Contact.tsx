import SectionWrapper from "./SectionWrapper";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export default function Contact() {
  return (
    <SectionWrapper
      id="contact"
      className="py-24 px-6 max-w-2xl mx-auto text-center"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
        Konuşalım
      </h2>
      <p className="text-secondary text-lg mb-10 leading-relaxed">
        Yeni fırsatlara, iş birliği tekliflerine veya sadece bir merhaba mesajına
        her zaman açığım.
      </p>

      <a
        href="mailto:your@email.com"
        className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-accent to-accent-2 text-white font-medium hover:opacity-90 transition-opacity mb-12"
      >
        <Mail size={18} />
        E-posta Gönder
      </a>

      <div className="flex justify-center gap-8">
        <a
          href="https://github.com/username"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-primary transition-colors"
          aria-label="GitHub"
        >
          <Github size={24} />
        </a>
        <a
          href="https://linkedin.com/in/username"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-primary transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin size={24} />
        </a>
        <a
          href="https://twitter.com/username"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-primary transition-colors"
          aria-label="Twitter"
        >
          <Twitter size={24} />
        </a>
      </div>
    </SectionWrapper>
  );
}
