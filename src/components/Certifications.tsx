import { Award } from "lucide-react";
import { available } from "./PortfolioExtras";

const items = [
  ["Introduction to Large Language Models (LLMs)", "NPTEL · IIT Madras · 2026", "llm.pdf"],
  ["Programming with Generative AI", "NPTEL · IISc Bangalore · 2026", "genai.pdf"],
  ["Data Analytics Job Simulation", "Deloitte", "deloitte.pdf"],
  ["Data Structures and Algorithms", "GeeksforGeeks", "dsa.pdf"],
  ["Java Essentials: Deploying Real World Applications", "Coding Thinker", "java.pdf"]
];

export default function Certifications() {
  return (
    <section id="certifications" className="section-container">
      <p className="section-label">06 / Learning</p>
      <h2 className="section-title">My <span className="gradient-text">Certifications</span></h2>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map(([title,issuer,file]) => (
          <article key={title} className="portfolio-card flex items-start gap-4">
            <Award className="shrink-0 text-yellow-400" size={26}/>
            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-400">{issuer}</p>
              {available(file) && <a href={"/"+file} target="_blank" rel="noopener noreferrer"
                className="mt-4 inline-block text-sm text-blue-300 hover:underline"
                aria-label={"View certificate for "+title}>View certificate ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
