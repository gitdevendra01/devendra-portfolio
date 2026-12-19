import { Brain, Code2, Database } from "lucide-react";

const interests = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description:
      "Exploring machine learning, generative AI and large language model applications.",
  },
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Building responsive web applications with React, Python and REST APIs.",
  },
  {
    icon: Database,
    title: "Data Science",
    description:
      "Working with data analysis, visualization and predictive modelling.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-[#0b111c]">

      <div className="section-container">

        <p className="section-label">01 / About</p>

        <h2 className="section-title">
          About <span className="gradient-text">Me</span>
        </h2>

        <div className="max-w-4xl space-y-5
          text-slate-400 text-lg leading-8">

          <p>
            I am Devendra Kushwah, a final-year B.Tech
            student specializing in Artificial Intelligence
            and Robotics at Madhav Institute of Technology
            & Science, Gwalior.
          </p>

          <p>
            During my internship at Ethara AI, I gained
            hands-on experience in evaluating large language
            models, designing prompts and annotating training
            data for AI applications.
          </p>

          <p>
            I enjoy developing practical software solutions
            that combine artificial intelligence, backend
            development and intuitive user interfaces.
            I am currently looking for opportunities to
            contribute to real-world projects and grow as
            a software developer.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {interests.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="portfolio-card">

                <Icon size={32} className="text-blue-400 mb-5" />

                <h3 className="text-lg font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-400 leading-7 text-sm">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}