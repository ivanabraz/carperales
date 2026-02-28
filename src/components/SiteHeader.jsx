import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { NAVIGATION } from "../data/navigation";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(new Date());
  const [location, setLocation] = useState({ city: "Buenos Aires", country: "AR" });

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        let cityToDisplay = data.city;
        if (data.region === "Buenos Aires" || data.region === "CABA") {
          cityToDisplay = "Buenos Aires";
        }
        if (cityToDisplay) {
          setLocation({ city: cityToDisplay, country: data.country_code });
        }
      })
      .catch(() => console.log("Error detectando ubicación."));
  }, []);

  const year = now.getFullYear();
  const formattedDate = now.toLocaleDateString("en-US", {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  const formattedTime = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [open]);

  const handleAction = (item) => {
    setOpen(false);
    if (item.type === "mailto") {
      window.location.href = `mailto:${NAVIGATION.email.user}@${NAVIGATION.email.domain}`;
    }
  };

  return (
    <header className="relative w-full lg:hidden">
      {/* Barra superior fija o relativa según prefieras, aquí relativa para fluir con el diseño */}
      <div className={`flex justify-between items-center pt-5 pb-3 relative z-[60] bg-white transition-all duration-300 ${
        open ? "border-b-2 border-transparent" : "border-b-2 border-black"
      }`}>
        <Link to="/" className="text-lg font-medium" onClick={() => setOpen(false)}>
          Car Perales
        </Link>
        <button type="button" className="text-lg font-medium underline underline-offset-4" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Menú Fullscreen con Scroll Interno */}
      <div className={`fixed inset-0 bg-white z-[50] transition-transform duration-500 ease-in-out ${
        open ? "translate-y-0" : "-translate-y-full"
      }`}>
        {/* CLAVE: 'overflow-y-auto' permite que si el contenido es 
           más largo que la pantalla, se pueda scrollear sin encimarse.
        */}
        <div className="flex flex-col h-full overflow-y-auto px-5 pt-32 pb-10">
          
          <div className="flex flex-col flex-grow justify-between min-h-fit gap-y-12">
            
            {/* Parte Superior: Bio y Nav */}
            <div className="space-y-12">
              <p className="text-md font-medium text-neutral-400 leading-snug max-w-[30ch]">
                {NAVIGATION.description}
              </p>

              <nav className="flex flex-col gap-y-6">
                {NAVIGATION.menuItems.map((item) => {
                  const baseClass = "text-3xl font-medium transition-all duration-300 w-fit cursor-pointer";
                  if (item.type === "internal") return (
                    <NavLink key={item.label} to={item.to} onClick={() => setOpen(false)}
                      className={({ isActive }) => isActive ? `${baseClass} underline underline-offset-8` : `${baseClass} hover:opacity-50`}>
                      {item.label}
                    </NavLink>
                  );
                  const href = item.type === "mailto" ? "#" : NAVIGATION.linkedin;
                  return (
                    <a key={item.label} href={href} target={item.type === "external" ? "_blank" : undefined} rel="noreferrer"
                      onClick={(e) => { if(item.type === "mailto") { e.preventDefault(); handleAction(item); } else { setOpen(false); }}}
                      className={`${baseClass} hover:opacity-50`}>
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Parte Inferior: Footer */}
            <div className="text-sm text-neutral-400 tabular-nums pt-10">
              <span className="block capitalize mb-1">
                  {formattedDate}
              </span>
              <span className="block">
                  {formattedTime}
              </span>
              <span className="block">
                  {location.city}, {location.country}
              </span>
              <span className="block mt-4 text-black">
                  © {year} — Car Perales
              </span>
            </div>
            
          </div>
        </div>
      </div>
    </header>
  );
}