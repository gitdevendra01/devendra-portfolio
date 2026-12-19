import { ArrowRight, Mail, MapPin } from "lucide-react";
import { ProfileBadge, ResumeLinks } from "./PortfolioExtras";

export default function Hero() {
  return (
    <section id="home" className="hero-background flex min-h-screen items-center pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-[1150px] items-center gap-12 px-6 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2 text-sm text-green-400">
            <span className="size-2 rounded-full bg-green-400"/>Open to opportunities
          </p>
          <p className="mb-3 text-lg text-blue-400">Hello, I&apos;m</p>
          <h1 className="mb-5 text-5xl leading-[1.1] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Devendra<br/><span className="gradient-text">Kushwah</span>
          </h1>
          <h2 className="mb-5 text-xl font-medium text-slate-200 sm:text-2xl">AI &amp; Full-Stack Developer</h2>
          <p className="max-w-xl leading-8 text-slate-400 sm:text-lg">
            I build AI applications with Python and React. My recent work includes a fitness coach for Indian meal planning and a tool that turns scripts into narrated videos.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="primary-button">View Projects <ArrowRight size={18}/></a>
            <a href="#contact" className="secondary-button"><Mail size={18}/> Get in Touch</a>
          </div>
          <ResumeLinks/>
          <p className="mt-7 flex items-center gap-2 text-sm text-slate-400"><MapPin size={17}/>Gwalior, Madhya Pradesh, India</p>
        </div>
        <aside className="rounded-2xl border border-slate-700 bg-[#101827] p-7 shadow-2xl sm:p-9">
          <ProfileBadge/>
          <h2 className="text-2xl font-bold">Devendra Kushwah</h2>
          <p className="mt-2 text-blue-300">AI &amp; Robotics · MITS Gwalior</p>
          <dl className="my-6 space-y-4 border-t border-slate-700 pt-5 text-sm">
            <div><dt className="text-slate-400">Education</dt><dd>B.Tech · Final year</dd></div>
            <div><dt className="text-slate-400">Experience</dt><dd>LLM Trainer Intern · Ethara AI</dd></div>
          </dl>
          <div className="flex flex-wrap gap-2">
            {["Python","React","FastAPI","SQL"].map(t => <span className="tech-tag" key={t}>{t}</span>)}
          </div>
        </aside>
      </div>
    </section>
  );
}
