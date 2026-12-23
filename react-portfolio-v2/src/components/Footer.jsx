import { GithubIcon, LinkedinIcon } from "./Icon";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8 dark:border-white/10 dark:bg-navy-950">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400 sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.shortName}. Built with React, Tailwind CSS and Framer Motion.</p>
        <div className="flex items-center gap-4">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="hover:text-royal-600 dark:hover:text-cyan-300"><LinkedinIcon /></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="hover:text-royal-600 dark:hover:text-cyan-300"><GithubIcon /></a>
          <a href="#home" className="font-semibold hover:text-royal-600 dark:hover:text-cyan-300">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
