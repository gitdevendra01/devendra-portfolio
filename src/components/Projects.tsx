import Image from "next/image";
import { projects } from "./portfolio";
import { available } from "./PortfolioExtras";

export default function Projects() {
  return (
    <section id="projects" className="section-container">
      <p className="section-label">04 / Portfolio</p>
      <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p,i) => (
          <article key={p.title} className="portfolio-card flex flex-col">
            {available(p.image) ? (
              <a href={"/"+p.image} target="_blank" rel="noopener noreferrer">
                <Image src={"/"+p.image} alt={p.title+" preview"} width={720} height={405}
                  className="mb-5 aspect-video w-full rounded-lg bg-slate-950 object-contain"/>
              </a>
            ) : <p className="section-label">Project 0{i+1}</p>}
            <h3 className="mb-4 text-xl font-bold">{p.title}</h3>
            <p className="text-sm leading-7 text-slate-300">{p.description}</p>
            <ul className="my-5 list-disc space-y-2 pl-4 text-sm text-slate-400 marker:text-blue-400">
              {p.details.map(d => <li key={d}>{d}</li>)}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2">
              {p.stack.map(t => <span key={t} className="tech-tag">{t}</span>)}
            </div>
            {(p.repo || p.demo) && <div className="mt-5 flex gap-5 text-sm text-blue-300">
              {p.repo && <a className="hover:underline" href={p.repo} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
              {p.demo && <a className="hover:underline" href={p.demo} target="_blank" rel="noopener noreferrer">View demo ↗</a>}
            </div>}
          </article>
        ))}
      </div>
    </section>
  );
}
