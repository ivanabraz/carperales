import React from "react";
import ProjectCarousel from "./ProjectCarousel.jsx";

export default function ProjectCard({ project }) {
  if (!project) return null;

  return (
    <article 
      className="w-full max-w-full space-y-4 overflow-hidden" 
      id={`project-${project.id}`}
    >
      <div className="w-full min-w-0">
        <ProjectCarousel slides={project.slides} />
      </div>

      {/* Grid de información */}
      <div className="grid grid-cols-12 gap-x-8 gap-y-3 text-sm">
        {/* Título */}
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <div className="text-md font-semibold">{project.title}</div>
        </div>

        {/* Detalles y Descripción */}
        <div className="col-span-12 min-w-0 lg:col-span-5">
          <div className="space-y-0.5 text-black">
            {project.meta?.map((line, idx) => (
              <div key={idx} className="break-words">
                {line}
              </div>
            ))}
          </div>

          <p className="max-w-[70ch] break-words pt-5 text-neutral-400">
            {project.description}
          </p>
        </div>
      </div>
    </article>
  );
}