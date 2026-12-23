import { motion } from "framer-motion";

// Shared wrapper: consistent spacing, heading and scroll-in animation.
export default function Section({ id, title, intro, alt = false, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`py-20 sm:py-24 ${alt ? "bg-mist-100 dark:bg-navy-900/50" : ""}`}
    >
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-royal-600 to-cyan-400" />
          {intro && <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{intro}</p>}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

export const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.07 } }),
};
