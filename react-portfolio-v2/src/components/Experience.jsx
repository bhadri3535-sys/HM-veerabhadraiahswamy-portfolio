import { motion } from "framer-motion";
import Section, { reveal } from "./Section";
import Icon from "./Icon";
import { handsOn } from "../data/portfolio";

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Practical skills & hands-on experience"
      intro="Gained through academic coursework and personal projects. These are learning experiences, not employment history."
      alt
    >
      <div className="grid gap-5 md:grid-cols-2">
        {handsOn.map((h, i) => (
          <motion.article
            key={h.title}
            variants={reveal}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="card p-6"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-600/10 text-royal-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                <Icon name={h.icon} />
              </span>
              <h3 className="text-lg font-bold">{h.title}</h3>
            </div>
            <ul className="mt-4 grid gap-2">
              {h.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[15px] text-slate-600 dark:text-slate-300">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
