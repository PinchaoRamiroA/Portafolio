import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import ProjectCard from "../components/ProjectCard";
import ProjectType from "../utils/ProjectType";
import projectsJson from "../utils/Projects.json";

const projects: ProjectType[] = projectsJson.projects;
const CARD_WIDTH = 304;
const TOTAL_W = projects.length * CARD_WIDTH;
const SCROLL_SPEED = 1;

export default function Projects() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const [hovering, setHovering] = useState(false);
  const [visibleIdx, setVisibleIdx] = useState(0);

  const duplicated = [...projects, ...projects];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const tick = () => {
      if (!hovering) {
        el.scrollLeft += SCROLL_SPEED;
        if (el.scrollLeft >= TOTAL_W) {
          el.scrollLeft = 0;
        }
        setVisibleIdx(Math.round(el.scrollLeft / CARD_WIDTH) % projects.length);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [hovering]);

  const goNext = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft += CARD_WIDTH;
    setVisibleIdx(Math.round(el.scrollLeft / CARD_WIDTH) % projects.length);
  };

  const goPrev = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft -= CARD_WIDTH;
    if (el.scrollLeft < 0) el.scrollLeft = TOTAL_W;
    setVisibleIdx(Math.round(el.scrollLeft / CARD_WIDTH) % projects.length);
  };

  return (
    <section className="px-4 md:px-8 py-8">
      <h2 className="text-3xl font-bold text-center text-indigo-300 mb-8 font-mono">
        Proyectos
      </h2>

      <div className="relative group">
        <button
          onClick={goPrev}
          aria-label="Anterior"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-10 w-10 h-10 rounded-full bg-indigo-900/80 text-white flex items-center justify-center hover:bg-indigo-700 shadow-lg transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <FaChevronLeft />
        </button>

        <div
          ref={scrollRef}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="flex overflow-x-auto gap-6 px-2 py-4 scrollbar-hide"
        >
          {duplicated.map((project, i) => (
            <div key={`${project.title}-${i}`} className="shrink-0 w-[280px]">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <button
          onClick={goNext}
          aria-label="Siguiente"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-10 w-10 h-10 rounded-full bg-indigo-900/80 text-white flex items-center justify-center hover:bg-indigo-700 shadow-lg transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <FaChevronRight />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-6">
        {projects.map((_, i) => (
          <button
            key={i}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === visibleIdx
                ? "bg-indigo-400 w-6"
                : "bg-indigo-800/40 hover:bg-indigo-600/60 w-2.5"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
