import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import Section, { reveal } from "./Section";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <Section id="education" title="Education" alt>
      <ol className="relative space-y-5 border-l-2 border-royal-600/25 pl-6 dark:border-cyan-400/30 sm:pl-8">
        {education.map((e, i) => (
          <motion.li
            key={e.school}
            variants={reveal}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[39px] top-6 grid h-6 w-6 place-items-center rounded-full border-4 border-white sm:-left-[47px] dark:border-navy-950 ${
                e.current ? "bg-cyan-500" : "bg-royal-600"
              }`}
            />
            <article className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex gap-4">
                  <span className="mt-1 hidden h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal-600/10 text-royal-600 dark:bg-cyan-400/10 dark:text-cyan-300 sm:grid">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{e.school}</h3>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">{e.program}</p>
                    <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">{e.period}</p>
                  </div>
                </div>
                <span className="chip text-base font-bold">{e.score}</span>
              </div>
              {e.current && (
                <p className="mt-3 text-sm font-semibold text-royal-600 dark:text-cyan-300">Currently pursuing, graduating 2027</p>
              )}
            </article>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
