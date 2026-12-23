import { motion } from "framer-motion";
import Section, { reveal } from "./Section";
import Icon from "./Icon";
import { aboutPoints, profile } from "../data/portfolio";

export default function About() {
  return (
    <Section id="about" title="About me" intro={profile.objective}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {aboutPoints.map((p, i) => (
          <motion.li
            key={p.title}
            variants={reveal}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="card flex gap-4 p-5"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-royal-600/10 text-royal-600 dark:bg-cyan-400/10 dark:text-cyan-300">
              <Icon name={p.icon} />
            </span>
            <div>
              <h3 className="text-base font-bold">{p.title}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{p.text}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}
