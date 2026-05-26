import SectionWrapper from "./SectionWrapper";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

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
        href="https://mail.google.com/mail/?view=cm&fs=1&to=onurakbas.342@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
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
          <FaGithub size={24} />
        </a>
        <a
          href="https://www.linkedin.com/in/onur-akba%C5%9F-204663238/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-primary transition-colors"
          aria-label="LinkedIn"
        >
          <FaLinkedin size={24} />
        </a>
        <a
          href="https://x.com/onlyZeref"
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:text-primary transition-colors"
          aria-label="Twitter"
        >
          <FaXTwitter size={24} />
        </a>
      </div>
    </SectionWrapper>
  );
}
