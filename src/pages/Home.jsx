import React from "react";
import FooterNav from "../components/FooterNav.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function Home() {

  return (
    <div id="index">
      <div className="flex items-end justify-between gap-6">
        <div className="text-sm font-semibold">Recent Projects</div>
      </div>

      <div className="mt-6 space-y-14">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      <div className="mt-10">
        <FooterNav />
      </div>
    </div>
  );
}