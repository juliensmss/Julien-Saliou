import React, { useState, useEffect, useCallback } from "react";
import Navbar, { SystemiaTab } from "./components/Navbar";
import PortfolioView from "./components/PortfolioView";
import ToolsSimulators from "./components/ToolsSimulators";
import ContactInvitations from "./components/ContactInvitations";
import CookieBanner from "./components/CookieBanner";
import { trackTabChange } from "./lib/analytics";

function getTabFromHash(): SystemiaTab {
  const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  if (hash === "solutions" || hash === "tools") return "tools";
  if (hash === "contact") return "contact";
  return "portfolio";
}

function getHashForTab(tab: SystemiaTab): string {
  if (tab === "tools") return "#solutions";
  if (tab === "contact") return "#contact";
  return "#portfolio";
}

export default function App() {
  const [activeTab, setActiveTab] = useState<SystemiaTab>(() => getTabFromHash());

  const handleTabChange = useCallback((tab: SystemiaTab) => {
    setActiveTab(tab);
    trackTabChange(tab);
    const targetHash = getHashForTab(tab);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    trackTabChange(getTabFromHash());

    const handleHashChange = () => {
      const nextTab = getTabFromHash();
      setActiveTab(nextTab);
      trackTabChange(nextTab);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("popstate", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handleHashChange);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-emerald-600 selection:text-white">
      {/* 1. Global Navigation Bar with 3 Tabs */}
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />

      {/* 2. Main Content Tab Container */}
      <main className="flex-1 w-full">
        {activeTab === "portfolio" && (
          <div className="w-full">
            {/* Portfolio View with contact and solutions navigation callbacks */}
            <PortfolioView 
              onNavigateToContact={() => handleTabChange("contact")} 
              onNavigateToTools={() => handleTabChange("tools")}
            />
          </div>
        )}

        {activeTab === "tools" && (
          <div className="w-full">
            {/* Tab 2: Solutions */}
            <ToolsSimulators />
          </div>
        )}

        {activeTab === "contact" && (
          <div className="w-full">
            {/* Tab 3: Contact & Invitations */}
            <ContactInvitations />
          </div>
        )}
      </main>

      {/* 3. Bandeau RGPD discret de gestion des cookies & mentions légales */}
      <CookieBanner onNavigateToContact={() => handleTabChange("contact")} />
    </div>
  );
}
