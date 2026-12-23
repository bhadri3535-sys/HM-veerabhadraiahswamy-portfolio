import { motion } from "framer-motion";
import Section, { reveal } from "./Section";
import Icon from "./Icon";
import { careerInterests, profile } from "../data/portfolio";

export default function CareerInterests() {
  return (
    <Section id="interests" title="Career interests" intro="Roles and areas I am looking to start my career in.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {careerInterests.map((c, i) => (
          <motion.li
            key={c.label}
            variants={reveal}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="card flex items-center gap-4 p-5"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal-600/10 text-royal-600 dark:bg-cyan-400/10 dark:text-cyan-300">
              <Icon name={c.icon} />
            </span>
            <span className="text-base font-semibold text-navy-900 dark:text-white">{c.label}</span>
          </motion.li>
        ))}
      </ul>

      <div className="mt-12">
        <h3 className="text-lg font-bold">Languages</h3>
        <ul className="mt-3 flex flex-wrap gap-3">
          {profile.languages.map((l) => (
            <li key={l} className="rounded-full border border-slate-200 px-5 py-2 font-medium text-navy-900 dark:border-white/15 dark:text-white">
              {l}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
