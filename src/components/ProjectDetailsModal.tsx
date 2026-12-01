import { Fragment, useEffect } from "react";
import { Project } from "../types";
import { motion, AnimatePresence } from "motion/react";
import SmartImage from "./SmartImage";
import { X, MapPin, Calendar, Award, CheckCircle, TrendingUp, Info } from "lucide-react";

const FLAG_EMOJI_TO_CODE: Record<string, string> = {
  "🇫🇷": "FR",
  "🇶🇦": "QA",
  "🇳🇬": "NG",
  "🇦🇴": "AO",
  "🇨🇬": "CG",
  "🇩🇰": "DK",
};

function CountryFlag({ code }: { code: string }) {
  const baseClass = "inline-block w-[18px] h-[12px] rounded-[2px] border border-black/15 align-[-1px] shrink-0 shadow-[0_0_1px_rgba(0,0,0,0.1)]";

  switch (code) {
    case "FR":
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label="Drapeau France">
          <rect width="6" height="12" x="0" fill="#002395" />
          <rect width="6" height="12" x="6" fill="#FFFFFF" />
          <rect width="6" height="12" x="12" fill="#ED2939" />
        </svg>
      );
    case "QA":
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label="Drapeau Qatar">
          <rect width="18" height="12" fill="#8A1538" />
          <polygon
            fill="#FFFFFF"
            points="0,0 5,0 6.8,1 5,2 6.8,3 5,4 6.8,5 5,6 6.8,7 5,8 6.8,9 5,10 6.8,11 5,12 0,12"
          />
        </svg>
      );
    case "NG":
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label="Drapeau Nigeria">
          <rect width="6" height="12" x="0" fill="#008751" />
          <rect width="6" height="12" x="6" fill="#FFFFFF" />
          <rect width="6" height="12" x="12" fill="#008751" />
        </svg>
      );
    case "AO":
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label="Drapeau Angola">
          <rect width="18" height="6" y="0" fill="#CC092F" />
          <rect width="18" height="6" y="6" fill="#000000" />
          <circle cx="9" cy="6" r="2.2" fill="none" stroke="#FFCB00" strokeWidth="0.9" strokeDasharray="3.8 1.4" />
          <path d="M7.8 7.4 L10.6 5.2" stroke="#FFCB00" strokeWidth="0.9" strokeLinecap="round" />
          <circle cx="9" cy="5.5" r="0.65" fill="#FFCB00" />
        </svg>
      );
    case "CG":
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label="Drapeau Congo">
          <rect width="18" height="12" fill="#FBDE4A" />
          <polygon points="0,0 12,0 0,12" fill="#009543" />
          <polygon points="18,12 6,12 18,0" fill="#DC241F" />
        </svg>
      );
    case "DK":
      return (
        <svg viewBox="0 0 18 12" className={baseClass} aria-label="Drapeau Danemark">
          <rect width="18" height="12" fill="#C8102E" />
          <rect width="2.2" height="12" x="5.2" fill="#FFFFFF" />
          <rect width="18" height="2.2" y="4.9" fill="#FFFFFF" />
        </svg>
      );
    default:
      return null;
  }
}

function renderTextWithFlags(text: string) {
  const parts = text.split(/(🇫🇷|🇶🇦|🇳🇬|🇦🇴|🇨🇬|🇩🇰)/g);
  return parts.map((part, idx) => {
    const code = FLAG_EMOJI_TO_CODE[part];
    if (code) {
      return (
        <Fragment key={idx}>
          <CountryFlag code={code} />
        </Fragment>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function renderResultDetail(detail: string, isDarkMode: boolean) {
  const lines = detail.split("\n");
  if (lines.length === 1) {
    return <span>{renderTextWithFlags(detail)}</span>;
  }

  const [intro, ...subItems] = lines;
  return (
    <>
      <span>{renderTextWithFlags(intro)}</span>
      <div className="mt-2.5 flex flex-wrap gap-2 pl-1">
        {subItems.map((line, i) => {
          const cleanLine = line.replace(/^\s*•\s*/, "");
          return (
            <span
              key={i}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium ${
                isDarkMode
                  ? "border-neutral-700 bg-neutral-800/70 text-neutral-200"
                  : "border-neutral-200 bg-neutral-50 text-neutral-800"
              }`}
            >
              {renderTextWithFlags(cleanLine)}
            </span>
          );
        })}
      </div>
    </>
  );
}

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
  isDarkMode?: boolean;
}

export default function ProjectDetailsModal({ project, onClose, isDarkMode = false }: ProjectDetailsModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const mBg = isDarkMode ? "bg-neutral-900 text-neutral-100" : "bg-white text-[#37352f]";
  const mBorder = isDarkMode ? "border-neutral-800" : "border-neutral-200";
  const mTextMuted = isDarkMode ? "text-neutral-500" : "text-neutral-400";
  const mTextSubtle = isDarkMode ? "text-neutral-400" : "text-neutral-600";
  const mBgMuted = isDarkMode ? "bg-neutral-950" : "bg-[#f7f7f5]";
  const mBorderMuted = isDarkMode ? "border-neutral-850" : "border-neutral-200";
  const mTextHeader = isDarkMode ? "text-white" : "text-[#37352f]";
  const mCloseBtn = isDarkMode 
    ? "border-neutral-850 bg-neutral-950 text-neutral-400 hover:text-white hover:bg-neutral-800" 
    : "border-neutral-200 bg-white text-neutral-500 hover:text-neutral-950 hover:bg-neutral-100";
  const mTitleGradient = isDarkMode
    ? "from-neutral-900 via-neutral-900/40 to-black/60"
    : "from-white via-white/40 to-transparent";

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
            id="modal-overlay"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className={`relative w-full max-w-[95%] lg:max-w-6xl xl:max-w-7xl overflow-hidden rounded-2xl border ${mBorder} ${mBg} shadow-2xl z-10`}
            id={`modal-${project.id}`}
          >
            {/* Top Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fiche projet"
              title="Fermer (Échap)"
              className={`absolute top-4 right-4 z-20 rounded-full border ${mCloseBtn} p-2 transition cursor-pointer`}
              id="close-button"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header Image/Gradient */}
            <div className="relative h-48 sm:h-64 bg-neutral-950 overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-t ${mTitleGradient} z-10`} />
              <SmartImage
                projectId={project.id}
                initialSrc={project.image}
                alt={project.title}
                className="h-full w-full object-cover opacity-60"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
                  <Award className="h-3 w-3" />
                  {project.client}
                </span>
                <h3 className={`mt-2 text-2xl sm:text-3xl font-bold font-sans tracking-tight ${mTextHeader} leading-tight`}>
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Content Area */}
            <div className="max-h-[60vh] overflow-y-auto p-6 sm:p-8 space-y-6" id="modal-scrollable">
              {/* Project Metadata grid */}
              <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 border-b ${mBorderMuted} pb-6 text-sm ${mTextSubtle}`}>
                <div className={`flex items-start gap-2.5 p-3 rounded-xl border ${mBorderMuted} ${isDarkMode ? "bg-neutral-900/60" : "bg-slate-50/80"} min-w-0`}>
                  <Calendar className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-medium">Durée</p>
                    <p className={`font-semibold text-xs sm:text-sm ${isDarkMode ? "text-neutral-200" : "text-neutral-800"} break-words`}>
                      {project.duration}
                    </p>
                  </div>
                </div>

                <div className={`flex items-start gap-2.5 p-3 rounded-xl border ${mBorderMuted} ${isDarkMode ? "bg-neutral-900/60" : "bg-slate-50/80"} min-w-0`}>
                  <MapPin className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-medium">Lieu de Mission</p>
                    <p className={`font-semibold text-xs sm:text-sm ${isDarkMode ? "text-neutral-200" : "text-neutral-800"} break-words leading-snug`}>
                      {project.location}
                    </p>
                  </div>
                </div>

                <div className={`flex items-start gap-2.5 p-3 rounded-xl border ${mBorderMuted} ${isDarkMode ? "bg-neutral-900/60" : "bg-slate-50/80"} min-w-0`}>
                  <Info className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-medium">Secteur Cible</p>
                    <p className={`font-semibold text-xs sm:text-sm ${isDarkMode ? "text-neutral-200" : "text-neutral-800"} break-words leading-snug`}>
                      {project.category === "critical"
                        ? "Milieu Critique / Sûreté"
                        : project.category === "energy"
                        ? "Performance Énergie / ISO 50001"
                        : project.category === "lean"
                        ? "Excellence Opérationnelle"
                        : "Sujets Digitaux & Innovation"}
                    </p>
                  </div>
                </div>
              </div>

              {project.subProjects && project.subProjects.length > 0 ? (
                <div className="space-y-6">
                  {project.subProjectsIntro && (
                    <p className={`${isDarkMode ? "text-neutral-300" : "text-neutral-700"} text-sm sm:text-base leading-relaxed`}>
                      {project.subProjectsIntro}
                    </p>
                  )}

                  {project.subProjects.map((sub) => (
                    <section
                      key={sub.number}
                      className={`rounded-2xl border ${mBorderMuted} ${isDarkMode ? "bg-neutral-950/60" : "bg-slate-50/70"} p-5 sm:p-6 space-y-6`}
                    >
                      {/* Sub-project Header */}
                      <div className={`space-y-3 border-b ${mBorderMuted} pb-4`}>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center rounded-md bg-emerald-600 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                            Projet {sub.number}
                          </span>
                          <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${
                            isDarkMode
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                              : "border-emerald-200 bg-emerald-50 text-emerald-700"
                          }`}>
                            {sub.tag}
                          </span>
                        </div>
                        <h4 className={`text-lg sm:text-xl font-bold tracking-tight ${mTextHeader}`}>
                          {sub.title}
                        </h4>
                        <div className={`flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm ${mTextSubtle}`}>
                          <span>
                            <strong className={isDarkMode ? "text-neutral-200" : "text-neutral-800"}>Durée :</strong> {sub.duration}
                          </span>
                          <span>
                            <strong className={isDarkMode ? "text-neutral-200" : "text-neutral-800"}>Environnement :</strong> {sub.environment}
                          </span>
                          <span>
                            <strong className={isDarkMode ? "text-neutral-200" : "text-neutral-800"}>Lieu :</strong> {sub.location}
                          </span>
                        </div>
                      </div>

                      {/* Sub-project Context */}
                      <div className="space-y-2">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-emerald-500 font-mono">
                          Contexte & Enjeux
                        </h5>
                        <p className={`${isDarkMode ? "text-neutral-300" : "text-neutral-700"} text-sm sm:text-base leading-relaxed`}>
                          {sub.context}
                        </p>
                      </div>

                      {/* Sub-project Methodology */}
                      <div className="space-y-3">
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-emerald-500 font-mono">
                          Méthodologie & Actions menées
                        </h5>
                        <div className="space-y-2.5">
                          {sub.methodology.map((step, idx) => {
                            const parts = step.split(":");
                            const title = parts[0];
                            const desc = parts.slice(1).join(":");
                            return (
                              <div key={idx} className={`flex gap-3 text-sm ${isDarkMode ? "text-neutral-300" : "text-neutral-700"} leading-relaxed`}>
                                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                                <div>
                                  {desc ? (
                                    <p>
                                      <strong className={`${isDarkMode ? "text-neutral-100" : "text-neutral-900"} font-semibold`}>{title}:</strong>
                                      {desc}
                                    </p>
                                  ) : (
                                    <p>{step}</p>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Sub-project Results */}
                      <div className={`space-y-3.5 border-t ${mBorderMuted} pt-4`}>
                        <h5 className="text-xs font-semibold uppercase tracking-wider text-emerald-500 font-mono flex items-center gap-2">
                          <TrendingUp className="h-4 w-4" />
                          Résultats & Valeur Ajoutée
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {sub.results.kpis.map((kpi, idx) => (
                            <span
                              key={idx}
                              className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
                            >
                              {kpi}
                            </span>
                          ))}
                        </div>
                        <ul className={`space-y-2 text-sm ${isDarkMode ? "text-neutral-300" : "text-neutral-700"} pl-1 list-disc list-inside`}>
                          {sub.results.details.map((detail, idx) => {
                            const parts = detail.split(":");
                            const title = parts[0];
                            const desc = parts.slice(1).join(":");
                            return (
                              <li key={idx} className="leading-relaxed marker:text-emerald-500">
                                {desc ? (
                                  <span>
                                    <strong className={`${isDarkMode ? "text-neutral-100" : "text-neutral-900"} font-semibold`}>{title}:</strong>
                                    {desc}
                                  </span>
                                ) : (
                                  <span>{detail}</span>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </section>
                  ))}
                </div>
              ) : (
                <>
                  {/* Presentation Panel */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">Contexte & Enjeux</h4>
                    <p className={`${isDarkMode ? "text-neutral-300" : "text-neutral-700"} text-sm sm:text-base leading-relaxed whitespace-pre-line`}>
                      {project.presentation}
                    </p>
                  </div>

                  {/* Methodology & Steps Checklist */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono">Méthodologie & Actions menées</h4>
                    <div className="space-y-3">
                      {project.methodology.map((step, idx) => {
                        const parts = step.split(":");
                        const title = parts[0];
                        const desc = parts.slice(1).join(":");
                        return (
                          <div key={idx} className={`flex gap-3 text-sm ${isDarkMode ? "text-neutral-300" : "text-neutral-700"} leading-relaxed`}>
                            <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                            <div>
                              {desc ? (
                                <p>
                                  <strong className={`${isDarkMode ? "text-neutral-150" : "text-neutral-900"} font-medium`}>{title}:</strong>
                                  {desc}
                                </p>
                              ) : (
                                <p>{step}</p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Field / Illustration Photo */}
                  {project.detailImage && (
                    <div className="pt-2">
                      <div className={`overflow-hidden rounded-xl border ${mBorderMuted} shadow-sm`}>
                        <img
                          src={project.detailImage}
                          alt={`${project.title} — ${project.client}`}
                          className="w-full h-auto block object-cover"
                        />
                      </div>
                      {project.detailImageCaption && (
                        <p className={`mt-2 text-xs ${mTextSubtle} text-center italic`}>
                          {project.detailImageCaption}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Quantified High KPIs and Results */}
                  <div className={`space-y-4 border-t ${mBorderMuted} pt-6`}>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 font-mono flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Résultats & Valeur Ajoutée
                    </h4>
                    
                    {/* Result Badges */}
                    <div className="flex flex-wrap gap-2">
                      {project.results.kpis.map((kpi, idx) => (
                        <span
                          key={idx}
                          className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-300"
                        >
                          {kpi}
                        </span>
                      ))}
                    </div>

                    {/* Performance Bullet Lists */}
                    <ul className={`space-y-2.5 text-sm ${isDarkMode ? "text-neutral-300" : "text-neutral-700"} pl-1 list-disc list-inside`}>
                      {project.results.details.map((detail, idx) => (
                        <Fragment key={idx}>
                          <li className="leading-relaxed marker:text-emerald-500">
                            {renderResultDetail(detail, isDarkMode)}
                          </li>
                          {project.resultDetailImage && project.resultDetailImage.afterIndex === idx && (
                            <li className="list-none my-4">
                              <div className={`overflow-hidden rounded-xl border ${mBorderMuted} shadow-sm`}>
                                <img
                                  src={project.resultDetailImage.src}
                                  alt={project.resultDetailImage.alt || `${project.title} — ${project.client}`}
                                  className="w-full h-auto block object-cover"
                                />
                              </div>
                            </li>
                          )}
                        </Fragment>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>

            {/* Un seul bandeau couleur gris foncé épuré */}
            {(project.id === "totalenergies" || project.id === "lgcf") && (
              <div className="bg-neutral-900 border-t border-neutral-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed font-normal">
                  De par cette expérience, est né <strong className="text-emerald-400 font-semibold">UniSme</strong> pour simplifier et booster la démarche ISO 50001 et le Système de Management de l'Énergie (SMEn).
                </p>
                <span className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-800 border border-neutral-700 text-emerald-400 font-semibold text-xs">
                  <span>Déploiement à venir</span>
                </span>
              </div>
            )}

            {project.id === "junivers" && (
              <div className="bg-neutral-900 border-t border-neutral-800 px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                <p className="text-neutral-200 text-xs sm:text-sm">
                  Projet d'application web explorant l'IA générative et les modèles psychologiques.
                </p>
                <a
                  href="https://junivers.fr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition cursor-pointer"
                >
                  <span>Visiter Junivers ↗</span>
                </a>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
