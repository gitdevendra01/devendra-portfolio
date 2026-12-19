import {
  Code2,
  Brain,
  Layout,
  Server,
  Database,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      "Python", "C++", "Java", "SQL",
      "JavaScript", "TypeScript",
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    skills: [
      "Machine Learning",
      "Generative AI",
      "LLM Evaluation",
      "Prompt Engineering",
      "Scikit-learn",
    ],
  },
  {
    title: "Frontend Development",
    icon: Layout,
    skills: [
      "React.js", "HTML", "CSS",
      "JavaScript", "TypeScript",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      "Python", "FastAPI", "Flask",
      "REST APIs", "Authentication",
    ],
  },
  {
    title: "Data & Databases",
    icon: Database,
    skills: [
      "MySQL", "SQLite", "Pandas",
      "NumPy", "Matplotlib",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      "Git", "GitHub", "VS Code",
      "Jupyter Notebook", "Ollama", "FFmpeg",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-container">

      <p className="section-label">02 / Expertise</p>

      <h2 className="section-title">
        Technical <span className="gradient-text">Skills</span>
      </h2>

      <div className="grid md:grid-cols-2
        lg:grid-cols-3 gap-6">

        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div key={group.title} className="portfolio-card">

              <Icon size={28} className="text-blue-400 mb-5" />

              <h3 className="text-lg font-semibold mb-5">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-2">

                {group.skills.map((skill) => (
                  <span key={skill} className="tech-tag">
                    {skill}
                  </span>
                ))}

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}