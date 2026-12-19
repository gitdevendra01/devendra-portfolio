import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "B.Tech — Artificial Intelligence and Robotics",
    institute:
      "Madhav Institute of Technology & Science, Gwalior",
    result: "Final Year",
  },
  {
    degree: "Higher Secondary Education — Class XII",
    institute: "MP Board",
    result: "89.8%",
  },
  {
    degree: "Secondary Education — Class X",
    institute: "MP Board",
    result: "79%",
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-[#0b111c]">

      <div className="section-container">

        <p className="section-label">05 / Academics</p>

        <h2 className="section-title">
          My <span className="gradient-text">Education</span>
        </h2>

        <div className="space-y-5">

          {education.map((item) => (
            <div
              key={item.degree}
              className="portfolio-card flex flex-col
                sm:flex-row sm:items-center
                justify-between gap-5"
            >

              <div className="flex items-center gap-5">

                <GraduationCap
                  size={32}
                  className="text-blue-400 shrink-0"
                />

                <div>

                  <h3 className="text-lg font-semibold">
                    {item.degree}
                  </h3>

                  <p className="text-slate-400 mt-2 text-sm">
                    {item.institute}
                  </p>

                </div>

              </div>

              <span className="text-blue-400 font-semibold
                whitespace-nowrap">
                {item.result}
              </span>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}