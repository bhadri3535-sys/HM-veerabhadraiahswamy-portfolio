import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { profile } from "../data/portfolio";
import { useTyping } from "../hooks/useTyping";

export default function Hero() {
  const typed = useTyping(profile.typedTitles);

  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Soft blue background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-royal-500/15 blur-3xl dark:bg-royal-500/25" />
        <div className="absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-400/10" />
        <div
          className="absolute inset-0 opacity-[.35] dark:opacity-[.18]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(29,78,216,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(29,78,216,.10) 1px,transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse at 70% 40%, black, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 70% 40%, black, transparent 70%)",
          }}
        />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-400/10 px-4 py-1.5 text-sm font-semibold text-royal-700 dark:text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-500" aria-hidden="true" />
            {profile.status}
          </p>

          <p className="mt-7 text-xl font-semibold text-royal-600 dark:text-cyan-300">Hello, I’m</p>
          <h1 className="mt-1 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
            {profile.title}
          </p>

          <p className="mt-5 flex h-9 items-center text-lg font-medium text-royal-600 dark:text-cyan-300" aria-live="off">
            <span aria-hidden="true">{typed}</span>
            <span aria-hidden="true" className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-cyan-500" />
            <span className="sr-only">{profile.typedTitles.join(", ")}</span>
          </p>

          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Explore projects <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a href={profile.resume} download className="btn-outline">
              <Download className="h-5 w-5" aria-hidden="true" /> Download resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail className="h-5 w-5" aria-hidden="true" /> Contact me
            </a>
          </div>
        </motion.div>

        {/* Profile photo with a slowly rotating outer ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[380px]"
        >
          <div aria-hidden="true" className="absolute -inset-5 animate-spin-slow rounded-full border-2 border-dashed border-cyan-400/60 motion-reduce:animate-none" />
          <div aria-hidden="true" className="absolute -inset-10 rounded-full border border-royal-500/25" />
          <div className="relative animate-floaty motion-reduce:animate-none">
            <picture>
              <source srcSet={profile.photo.webp} type="image/webp" />
              <img
                src={profile.photo.png}
                width="720"
                height="720"
                alt={`Portrait of ${profile.shortName} in a navy blazer and white shirt`}
                className="h-auto w-full drop-shadow-[0_24px_40px_rgba(10,31,68,.35)]"
                fetchpriority="high"
              />
            </picture>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
