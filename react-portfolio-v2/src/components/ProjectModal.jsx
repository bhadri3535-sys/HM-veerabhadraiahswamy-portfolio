import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Trophy, X } from "lucide-react";
import ProjectVisual from "./ProjectVisual";

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-navy-900 sm:rounded-3xl sm:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-navy-900 hover:border-royal-600 dark:border-white/15 dark:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <ProjectVisual project={project} large />

        <h3 id="project-modal-title" className="mt-6 pr-12 text-2xl font-bold">{project.title}</h3>
        <p className="mt-1 font-medium text-royal-600 dark:text-cyan-300">{project.subtitle}</p>

        {project.achievement && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-amber-400/20 px-3 py-2 text-sm font-bold text-amber-800 dark:text-amber-300">
            <Trophy className="h-4 w-4" aria-hidden="true" /> {project.achievement}
          </p>
        )}

        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>

        <h4 className="mt-6 text-sm font-bold text-slate-500 dark:text-slate-400">Key features</h4>
        <ul className="mt-2 grid gap-2">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[15px]">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
              {f}
            </li>
          ))}
        </ul>

        <h4 className="mt-6 text-sm font-bold text-slate-500 dark:text-slate-400">Technologies</h4>
        <ul className="mt-2 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>

        {project.note && <p className="mt-6 text-sm font-medium text-slate-500 dark:text-slate-400">{project.note}</p>}
      </motion.div>
    </motion.div>
  );
}
