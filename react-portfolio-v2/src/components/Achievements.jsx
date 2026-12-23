import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { achievement } from "../data/portfolio";

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="py-20 sm:py-24 bg-mist-100 dark:bg-navy-900/50">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-700 p-8 text-white shadow-card sm:p-12"
        >
          <div aria-hidden="true" className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-amber-400 text-navy-950">
              <Trophy className="h-10 w-10" aria-hidden="true" />
            </span>
            <div>
              <h2 id="achievements-title" className="text-sm font-semibold text-cyan-300 dark:text-cyan-300">Achievement</h2>
              <p className="mt-1 font-display text-2xl font-extrabold leading-tight text-white sm:text-4xl">{achievement.title}</p>
              <p className="mt-3 text-lg text-white/80">{achievement.text}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
