"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50
      bg-[#080c14]/90 backdrop-blur-xl
      border-b border-slate-800">

      <div className="max-w-[1150px] mx-auto px-6
        h-[75px] flex items-center justify-between">

        <a href="#home" className="text-2xl font-bold">
          DK<span className="text-blue-400">.</span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm text-slate-300
                hover:text-blue-400 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden lg:inline-flex primary-button"
        >
          Contact Me
        </a>

        <button
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {isOpen && (
        <nav className="lg:hidden flex flex-col
          gap-5 px-6 py-6 bg-[#101827]
          border-t border-slate-800">

          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-blue-400"
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="primary-button"
          >
            Contact Me
          </a>

        </nav>
      )}

    </header>
  );
}