import SectionWrapper from "./SectionWrapper";
import { GitBranch, Link, X, Mail } from "lucide-react";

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
        href="mailto:onurakbas.342@gmail.com"
        className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-accent to-accent-2 text-white font-medium hover:opacity-90 transition-opacity mb-12"
      >
        <Mail size={18} />
        E-posta Gönder
      </a>

      <div className="flex justify-center gap-8">
        <a
          href="https://github.com/onlyZeref"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-primary transition-colors"
          aria-label="GitHub"
        >
          <GitBranch size={24} />
        </a>
        <a
          href="https://linkedin.com/in/onurakbas"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-primary transition-colors"
          aria-label="LinkedIn"
        >
          <Link size={24} />
        </a>
        <a
          href="https://twitter.com/onlyZeref"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-primary transition-colors"
          aria-label="Twitter"
        >
          <X size={24} />
        </a>
      </div>
    </SectionWrapper>
  );
}
