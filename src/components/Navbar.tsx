import React from "react";
import {
  Briefcase,
  SlidersHorizontal,
  Mail
} from "lucide-react";

export type SystemiaTab = "portfolio" | "tools" | "contact";

interface NavbarProps {
  activeTab: SystemiaTab;
  onTabChange: (tab: SystemiaTab) => void;
}

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const tabs = [
    {
      id: "portfolio" as const,
      label: "Portfolio",
      badge: "Existant Intact",
      icon: Briefcase,
      color: "hover:text-emerald-700"
    },
    {
      id: "tools" as const,
      label: "Solutions",
      badge: "Solutions Web",
      icon: SlidersHorizontal,
      color: "hover:text-amber-700"
    },
    {
      id: "contact" as const,
      label: "Contact",
      badge: "Contact",
      icon: Mail,
      color: "hover:text-purple-700"
    }
  ];

  const handleLogoClick = () => {
    onTabChange("portfolio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-100/95 backdrop-blur-md border-b border-slate-300 shadow-xs text-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center h-[65px] gap-1.5 sm:gap-4">
          
          {/* Left: Julien Saliou Brand with Logo Infini */}
          <button
            type="button"
            onClick={handleLogoClick}
            className="justify-self-start flex items-center gap-2 sm:gap-3 cursor-pointer group shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
            title="Julien Saliou - Portfolio"
            aria-label="Retour au Portfolio de Julien Saliou"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white border border-slate-300 p-1 shadow-xs group-hover:scale-105 group-hover:border-slate-400 transition-all flex items-center justify-center overflow-hidden shrink-0">
              <img
                src="/logo-infinity.png"
                alt="Julien Saliou Logo"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight font-sans text-black group-hover:text-slate-800 transition-colors hidden sm:inline-block leading-tight whitespace-nowrap">
              Julien Saliou
            </span>
          </button>

          {/* Center: 3 Main Tabs Nav (Portfolio, Solutions, Contact) */}
          <nav
            aria-label="Navigation principale"
            className="justify-self-center flex items-center justify-center gap-0.5 sm:gap-2 py-1"
          >
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`relative flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs transition whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-white text-slate-900 shadow-xs font-bold border border-slate-300"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 font-medium"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors shrink-0 ${
                      isActive ? "text-emerald-600" : "text-slate-500"
                    }`}
                  />
                  <span>{tab.label}</span>

                  {/* Active bottom line indicator with green/blue gradient */}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-emerald-500 to-sky-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Spacer (auto-balanced by 1fr) to ensure exact optical centering on mobile & desktop */}
          <div className="justify-self-end pointer-events-none" aria-hidden="true" />

        </div>
      </div>
    </header>
  );
}
