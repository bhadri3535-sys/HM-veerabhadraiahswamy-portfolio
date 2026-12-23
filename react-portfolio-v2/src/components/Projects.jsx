import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Trophy } from "lucide-react";
import Section, { reveal } from "./Section";
import ProjectVisual from "./ProjectVisual";
import ProjectModal from "./ProjectModal";
import { projects } from "../data/portfolio";

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <Section
      id="projects"
      title="Projects"
      intro="Academic and personal projects built around ESP32, Arduino and Raspberry Pi."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            variants={reveal}
            custom={i % 2}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            whileHover={{ y: -4 }}
            className="card flex min-w-0 flex-col p-5 transition-shadow hover:shadow-glow"
          >
            <ProjectVisual project={p} />

            <div className="mt-5 flex flex-1 flex-col">
              {p.achievement && (
                <p className="mb-3 inline-flex items-center gap-2 self-start rounded-lg bg-amber-400/20 px-3 py-1.5 text-sm font-bold text-amber-800 dark:text-amber-300">
                  <Trophy className="h-4 w-4" aria-hidden="true" /> {p.achievement}
                </p>
              )}
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-1 font-medium text-royal-600 dark:text-cyan-300">{p.subtitle}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{p.description}</p>

              <ul className="mt-4 grid gap-1.5">
                {p.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px]">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                    {f}
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {p.tech.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setSelected(p)}
                aria-haspopup="dialog"
                aria-label={`View details of ${p.title}`}
                className="btn-outline mt-6 self-start"
              >
                View details <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={close} />}</AnimatePresence>
    </Section>
  );
}
