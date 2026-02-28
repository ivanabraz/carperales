import React, { useMemo, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Keyboard } from "swiper/modules";

// Estilos de Swiper
import "swiper/css";
import "swiper/css/pagination";

export default function ProjectCarousel({ slides }) {
  const swiperRef = useRef(null);

  const safeSlides = useMemo(
    () => (slides?.length ? slides : [{ caption: "SIN IMÁGENES" }]),
    [slides]
  );

  return (
    <div className="relative w-full min-w-0 overflow-hidden rounded-[2px] bg-[#efeee9]">
      {/* Mantiene la proporción 8:5 y reserva el espacio exacto */}
      <div className="aspect-[8/5] w-full" />

      {/* Contenedor absoluto que ocupa el espacio del aspect-ratio */}
      <div className="absolute inset-0 h-full w-full">
        <Swiper
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          modules={[Pagination, Keyboard]}
          slidesPerView={1}
          loop={safeSlides.length > 1}
          keyboard={{ enabled: true }}
          // Estas props son clave para que se recalcule en mobile
          observer={true}
          observeParents={true}
          watchOverflow={true}
          className="h-full w-full"
          pagination={{
            type: "fraction",
            renderFraction: (currentClass, totalClass) =>
              `<span class="${currentClass}"></span>/<span class="${totalClass}"></span>`,
          }}
        >
          {safeSlides.map((s, idx) => (
            <SwiperSlide key={idx} className="h-full w-full">
              <div className="relative h-full w-full">
                {s?.src ? (
                  <img
                    src={s.src}
                    alt={s.alt || ""}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center">
                    <div className="text-sm tracking-[0.28em] text-black/35 uppercase">
                      {s?.caption || "Imagen"}
                    </div>
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Estilos específicos para la paginación */}
      <style>{`
        .swiper-pagination-fraction {
          position: absolute;
          right: 16px !important;
          bottom: 14px !important;
          left: auto !important;
          width: auto !important;
          font-size: 10px;
          letter-spacing: .22em;
          color: rgba(0,0,0,.35);
          font-family: Inter, ui-sans-serif, system-ui;
          z-index: 10;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}