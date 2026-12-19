import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800">

      <div className="max-w-[1150px] mx-auto
        px-6 py-7 flex flex-col sm:flex-row
        items-center justify-between gap-5">

        <a href="#home" className="text-2xl font-bold">
          DK<span className="text-blue-400">.</span>
        </a>

        <p className="text-sm text-slate-500 text-center">

          © 2026 Devendra Kushwah.
          All rights reserved.

        </p>

        <a
          href="#home"
          aria-label="Back to top"
          className="p-3 rounded-lg bg-slate-800
            hover:bg-blue-600 transition-colors"
        >
          <ArrowUp size={18} />
        </a>

      </div>

    </footer>
  );
}