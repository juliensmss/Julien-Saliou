import React from "react";
import { Factory, CheckCircle2, ClipboardCheck, RefreshCw, Clock } from "lucide-react";

export default function SmeIso50001Module() {
  return (
    <div className="space-y-6">
      {/* Module Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-mono">
            <Factory className="w-3.5 h-3.5 text-emerald-400" />
            <span>Norme Internationale ISO 50001:2018 • Système de Management de l'Énergie (SMEn)</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            UniSme • Simplifiez votre démarche ISO 50001
          </h2>

          <p className="text-sm text-slate-300 leading-relaxed">
            Boostez votre démarche <strong>ISO 50001</strong> et simplifiez au quotidien votre <strong>Système de Management de l'Énergie (SMEn)</strong>. Structurez votre gouvernance, centralisez le suivi de vos exigences normatives et pilotez efficacement vos plans d'actions dans une logique d'amélioration continue <strong>PDCA</strong>.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-300">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Conforme Exigences ISO 50001:2018</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ClipboardCheck className="w-3.5 h-3.5 text-sky-400" />
              <span>Pilotage & Gouvernance SMEn Simplifiés</span>
            </div>
            <div className="flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
              <span>Amélioration Continue & Préparation d'Audit</span>
            </div>
          </div>
        </div>
      </div>

      {/* Coming Soon Indicator (Replaces external link for now) */}
      <div className="flex flex-wrap items-center gap-3 px-1">
        <div className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-sm">
          <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Solution UniSme — À venir prochainement</span>
        </div>
      </div>
    </div>
  );
}
