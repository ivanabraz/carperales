import React from "react";

export default function CvSection({ label, items }) {
  return (
    <section className="border-t border-black py-3">
      <div className="grid grid-cols-12 gap-x-8 gap-y-4">
        <div className="col-span-4 md:col-span-6">
          <div className="text-sm font-medium">{label}</div>
        </div>
        <div className="col-span-8 md:col-span-6">
          <div className="space-y-4 text-sm text-black">
            {items.map((it, idx) => (
              <div key={idx} className="max-w-[78ch]">
                <div>{it.title}</div>
                {it.detail ? <div>{it.detail}</div> : null}
                {it.date ? <div className="text-neutral-400">{it.date}</div> : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}