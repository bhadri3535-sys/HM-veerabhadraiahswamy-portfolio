import { Fragment } from "react";
import { ChevronRight } from "lucide-react";
import Icon from "./Icon";

// Shows the real project photo when provided; otherwise a simple system-flow illustration.
export default function ProjectVisual({ project, large = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} prototype`}
        loading="lazy"
        className={`w-full rounded-xl object-cover ${large ? "h-64" : "h-44"}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`System flow for ${project.title}: ${project.flow.map((f) => f.label).join(", then ")}`}
      className={`flex w-full items-center justify-center gap-1 rounded-xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-700 px-3 ${large ? "h-64" : "h-44"}`}
    >
      {project.flow.map((f, i) => (
        <Fragment key={f.label}>
          <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-cyan-300 ring-1 ring-cyan-400/40 sm:h-12 sm:w-12">
              <Icon name={f.icon} className="h-6 w-6" />
            </span>
            <span className="text-[11px] font-medium leading-tight text-white/85 sm:text-xs">{f.label}</span>
          </div>
          {i < project.flow.length - 1 && <ChevronRight className="h-4 w-4 shrink-0 text-cyan-400/70" aria-hidden="true" />}
        </Fragment>
      ))}
    </div>
  );
}
