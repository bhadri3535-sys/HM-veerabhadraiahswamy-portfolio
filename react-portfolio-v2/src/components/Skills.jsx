import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Section, { reveal } from "./Section";
import Icon from "./Icon";
import { skills } from "../data/portfolio";

const PREVIEW = 4;

function SkillCard({ skill, index }) {
  const [open, setOpen] = useState(false);
  const extra = skill.items.length - PREVIEW;
  const shown = open ? skill.items : skill.items.slice(0, PREVIEW);
  const panelId = `skill-${skill.title.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <motion.article
      variants={reveal}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -4 }}
      className="card group flex flex-col p-6 transition-shadow hover:shadow-glow"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-royal-600 to-cyan-500 text-white">
          <Icon name={skill.icon} />
        </span>
        <h3 className="text-lg font-bold">{skill.title}</h3>
        <span className="ml-auto text-sm font-semibold text-slate-500 dark:text-slate-400">{skill.items.length}</span>
      </div>

      <ul id={panelId} className="mt-5 flex flex-wrap gap-2">
        {shown.map((s) => (
          <li key={s} className="chip">{s}</li>
        ))}
      </ul>

      {extra > 0 && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-4 inline-flex items-center gap-1 self-start rounded-md text-sm font-semibold text-royal-600 hover:underline dark:text-cyan-300"
        >
          {open ? "Show less" : `Show ${extra} more`}
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      )}
    </motion.article>
  );
}

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="Tools, boards and protocols I have used in academic and personal projects.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <SkillCard key={s.title} skill={s} index={i} />
        ))}
      </div>
    </Section>
  );
}
