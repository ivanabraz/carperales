import React, { useState, useEffect } from "react";
import { Outlet, Link, NavLink } from "react-router-dom";
import SiteHeader from "../components/SiteHeader.jsx";
import { NAVIGATION } from "../data/navigation";

export default function Shell() {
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
        setLocation({ 
            city: cityToDisplay, 
            country: data.country_code 
        });
        }
    })
    .catch(() => console.log("Error detectando ubicación, usando default."));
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

return (
    <div className="min-h-screen bg-white text-black" id="top">
        <div className="px-5 w-full">
            <div className="flex flex-col space-y-5">
                <header className="w-full lg:hidden">
                    <SiteHeader />
                </header>

                <div className="grid grid-cols-12 gap-y-10 gap-x-4 lg:gap-x-16">
                    <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:col-span-4 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:self-start">
                    <div className="space-y-5">
                        <Link to="/" className="text-md font-semibold italic">Car Perales</Link>
                        <p className="text-sm font-medium text-neutral-400 leading-relaxed max-w-[28ch]">
                        {NAVIGATION.description}
                        </p>

                        <nav className="space-y-1 text-sm text-black flex flex-col items-start">
                        {NAVIGATION.menuItems
                            .filter(item => item.label !== "Index")
                            .map((item) => {
                            const baseClass = "block underline underline-offset-4 hover:opacity-60 transition-opacity";
                            
                            if (item.type === "internal") return (
                                <NavLink key={item.label} to={item.to} className={baseClass}>
                                {item.label}
                                </NavLink>
                            );
                            
                            if (item.type === "mailto") return (
                                <a key={item.label} href={`mailto:${NAVIGATION.email.user}@${NAVIGATION.email.domain}`} className={baseClass}>
                                {item.label}
                                </a>
                            );

                            return (
                                <a 
                                key={item.label} 
                                href={NAVIGATION.linkedin} 
                                target="_blank" 
                                rel="noreferrer" 
                                className={baseClass}
                                >
                                {item.label}
                                </a>
                            );
                            })}
                        </nav>
                    </div>

                    <div className="py-5 text-sm text-neutral-400">
                        <span className="block capitalizemb-1">
                            {formattedDate}
                        </span>
                        <span className="block">
                            {formattedTime}
                        </span>
                        <span className="block">
                            {location.city}, {location.country}
                        </span>
                        <span className="block mt-4">
                            © {year} — Car Perales
                        </span>
                    </div>
                    </aside>

                    <main className="col-span-12 lg:col-span-8 min-w-0">
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    </div>
);
}