import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";

const ids = navLinks.map((l) => l.href.slice(1));

export default function Navbar({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  const linkClass = (href) =>
    `rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors ${
      active === href.slice(1)
        ? "text-royal-600 dark:text-cyan-300"
        : "text-slate-600 hover:text-royal-600 dark:text-slate-300 dark:hover:text-cyan-300"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-navy-950/85">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="Go to top">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-900 text-sm font-bold text-white ring-2 ring-cyan-400 dark:bg-white dark:text-navy-900">
            HM
          </span>
          <span className="hidden font-display text-[15px] font-semibold text-navy-900 dark:text-white sm:block">
            {profile.shortName}
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className={linkClass(l.href)} aria-current={active === l.href.slice(1) ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-navy-900 hover:border-royal-600 dark:border-white/15 dark:text-white dark:hover:border-cyan-400"
          >
            {dark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-navy-900 dark:border-white/15 dark:text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-slate-200 bg-white px-5 pb-4 pt-2 dark:border-white/10 dark:bg-navy-950 lg:hidden">
          <ul className="grid gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className={`block ${linkClass(l.href)}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
