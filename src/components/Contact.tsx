import {
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#0b111c]">

      <div className="section-container text-center">

        <p className="section-label">07 / Contact</p>

        <h2 className="section-title">
          Let&apos;s <span className="gradient-text">Connect</span>
        </h2>

        <p className="text-slate-400 text-lg
          leading-8 max-w-2xl mx-auto">

          I am currently open to internships, entry-level
          opportunities and collaborative projects in
          artificial intelligence and software development.

        </p>

        <div className="flex flex-wrap
          justify-center gap-4 mt-9">

          <a
            href="mailto:devkushwah942@gmail.com"
            className="primary-button"
          >
            <Mail size={19} />
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/devendra7489282450/"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            LinkedIn
            <ArrowUpRight size={19} />
          </a>

        </div>

        <div className="flex flex-col items-center
          gap-4 mt-10 text-slate-400">

          <a
            href="mailto:devkushwah942@gmail.com"
            className="flex items-center gap-2
              hover:text-blue-400"
          >
            <Mail size={18} />
            devkushwah942@gmail.com
          </a>

          <div className="flex items-center gap-2">
            <MapPin size={18} />
            Gwalior, Madhya Pradesh, India
          </div>

        </div>

      </div>

    </section>
  );
}