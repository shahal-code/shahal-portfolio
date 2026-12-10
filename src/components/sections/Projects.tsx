import { ExternalLink, Github } from "lucide-react";

import RippleButton from "@/components/ui/RippleButton";
import { PROJECTS } from "@/constants";

type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  github: string;
  demo: string;
  status?: string;
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative min-h-screen w-full flex flex-col justify-center items-center z-20 bg-transparent py-20 md:py-28 overflow-hidden"
    >
      <div className="premium-divider top-0" />

      {/* Section Header */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            My Projects
          </h2>
        </div>
      </div>

      {/* Project Cards */}
      <div className="relative z-10 w-full space-y-6">
        {PROJECTS.map((project: Project, index: number) => {
          const isLeft = index % 2 === 0;
          const hasDemo = Boolean(project.demo) && project.demo !== "#";

          return (
            <div
              key={project.title}
              className={`freelance-card-wrap ${
                isLeft ? "freelance-card-left" : "freelance-card-right"
              }`}
            >
              <article
                className="group relative rounded-xl border border-border/70 dark:border-white/10 bg-card/40 dark:bg-white/[0.02] backdrop-blur-sm overflow-hidden transition-colors duration-200 hover:border-border dark:hover:border-white/25 flex flex-col sm:flex-row"
                style={{ minHeight: "160px" }}
              >
                {/* Project Image */}
                <div
                  className={`relative w-full sm:w-[38%] h-36 min-[400px]:h-40 sm:h-auto sm:min-h-[180px] flex-shrink-0 overflow-hidden order-1 ${
                    isLeft ? "sm:order-0" : "sm:order-1"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading={index < 2 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 motion-safe:md:group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/15 to-transparent pointer-events-none" />
                </div>

                {/* Project Content */}
                <div
                  className={`flex flex-col justify-between gap-3 sm:gap-4 p-4 sm:p-6 md:p-7 flex-1 order-2 ${
                    isLeft ? "sm:order-1" : "sm:order-0"
                  }`}
                >
                  {/* Number + Status */}
                  <div
                    className="flex items-center justify-between gap-2 w-full"
                    style={{ flexDirection: isLeft ? "row" : "row-reverse" }}
                  >
                    <span className="font-mono text-[10px] sm:text-xs font-bold text-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {project.status && (
                      <span className="flex items-center gap-1.5 rounded-full border border-border/70 dark:border-white/15 bg-muted/50 dark:bg-white/10 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-foreground">
                        <span className="w-1 h-1 rounded-full bg-foreground" />
                        {project.status}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div className={`space-y-1.5 text-left ${isLeft ? "sm:text-left" : "sm:text-right"}`}>
                    <h3 className="text-sm sm:text-lg md:text-xl font-bold tracking-tight text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs leading-relaxed text-muted-foreground line-clamp-2 sm:line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div
                    className={`flex flex-wrap gap-1.5 justify-start ${
                      isLeft ? "sm:justify-start" : "sm:justify-end"
                    }`}
                  >
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border/60 dark:border-white/10 bg-muted/40 dark:bg-white/[0.03] px-2.5 py-0.5 text-[9px] font-medium text-foreground/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div
                    className={`flex flex-wrap items-center gap-2 pt-3 border-t border-border/50 dark:border-white/[0.06] justify-start ${
                      isLeft ? "sm:justify-start" : "sm:justify-end"
                    }`}
                  >
                    <RippleButton
                      className="h-8 rounded-full border border-border/80 dark:border-white/15 bg-muted/50 dark:bg-white/[0.04] px-4 text-[10px] font-semibold text-foreground transition-colors duration-200 hover:bg-muted dark:hover:border-white/30 dark:hover:bg-white/10 active:scale-95"
                      onClick={() =>
                        window.open(project.github, "_blank", "noopener,noreferrer")
                      }
                    >
                      <span className="flex items-center gap-1.5">
                        <Github className="w-3 h-3" />
                        Code
                      </span>
                    </RippleButton>

                    {hasDemo && (
                      <RippleButton
                        className="h-8 rounded-full border border-foreground/20 dark:border-white/30 bg-foreground/10 dark:bg-white/15 px-4 text-[10px] font-semibold text-foreground transition-colors duration-200 hover:bg-foreground/15 dark:hover:bg-white/25 active:scale-95"
                        onClick={() =>
                          window.open(project.demo, "_blank", "noopener,noreferrer")
                        }
                      >
                        <span className="flex items-center gap-1.5">
                          <ExternalLink className="w-3 h-3" />
                          Live Demo
                        </span>
                      </RippleButton>
                    )}
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
