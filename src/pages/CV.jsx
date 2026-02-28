import React from "react";
import { cvData } from "../data/cv.js";
import CvSection from "../components/CvSection.jsx";
import FooterNav from "../components/FooterNav.jsx";

export default function CV() {
  return (
    <div>
      <div className="flex items-start justify-between gap-6 border-b border-black">
        <div className="text-md font-semibold pb-2">CV</div>
      </div>

      <div className="mt-3 mb-10 grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-12">
        <div className="md:col-span-6 space-y-2">
          <div className="text-sm font-semibold">
            {cvData.name}
          </div>
          <div className="text-sm text-neutral-500">
            {cvData.tagline}
          </div>
        </div>
        <div className="md:col-span-6">
          <p className="text-sm text-neutral-400">
            {cvData.intro}
          </p>
        </div>
      </div>

      <div className="mt-8">
        {cvData.sections.map((s) => (
          <CvSection key={s.label} label={s.label} items={s.items} />
        ))}
      </div>

      <div className="mt-10">
        <FooterNav />
      </div>
    </div>
  );
}