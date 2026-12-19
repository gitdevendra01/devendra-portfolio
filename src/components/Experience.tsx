import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="bg-[#0b111c]">

      <div className="section-container">

        <p className="section-label">03 / Career</p>

        <h2 className="section-title">
          Professional{" "}
          <span className="gradient-text">Experience</span>
        </h2>

        <div className="portfolio-card">

          <div className="flex flex-col sm:flex-row
            justify-between gap-5 mb-6">

            <div className="flex items-start gap-4">

              <div className="p-3 bg-blue-500/10
                rounded-xl text-blue-400">
                <Briefcase size={28} />
              </div>

              <div>

                <h3 className="text-xl sm:text-2xl font-bold">
                  LLM Trainer Intern
                </h3>

                <p className="text-blue-400 mt-1">
                  Ethara AI
                </p>

              </div>

            </div>

            <div className="flex items-center gap-2
              text-slate-400 text-sm">

              <Calendar size={17} />
              Dec 2025 – Feb 2026

            </div>

          </div>

          <ul className="list-disc pl-5 space-y-3
            text-slate-400 leading-7 marker:text-blue-400">

            <li>
              Evaluated and ranked large language model
              responses for factual accuracy and consistency.
            </li>

            <li>
              Designed prompts and annotated training data
              for AI model improvement.
            </li>

            <li>
              Identified and corrected errors in AI-generated
              responses according to task guidelines.
            </li>

          </ul>

          <div className="flex flex-wrap gap-2 mt-7">

            {[
              "LLM Evaluation",
              "Prompt Engineering",
              "Data Annotation",
              "Generative AI",
              "Quality Assurance",
            ].map((skill) => (
              <span key={skill} className="tech-tag">
                {skill}
              </span>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}