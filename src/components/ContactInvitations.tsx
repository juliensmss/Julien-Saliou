import React, { useState } from "react";
import {
  Linkedin,
  ExternalLink,
  MessageSquare,
  Send,
  CheckCircle2,
  RotateCcw,
  User,
  Building2,
  AlertCircle
} from "lucide-react";
import { trackContactSubmit } from "../lib/analytics";

export const PREDEFINED_OBJECTS = [
  "Performance Industrielle",
  "Transformation Digitale",
  "Création de solutions web SaaS",
  "Junivers",
  "Autonomie",
  "Autres"
] as const;

export type PredefinedObject = typeof PREDEFINED_OBJECTS[number];

export default function ContactInvitations() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [objetType, setObjetType] = useState<"Professionnel" | "Particulier">("Professionnel");
  const [objetChoice, setObjetChoice] = useState<PredefinedObject>("Performance Industrielle");
  const [autrePrecision, setAutrePrecision] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Clé d'accès publique Web3Forms pour la transmission directe des messages reçus
  const WEB3FORMS_ACCESS_KEY = "00e1e277-2eac-4734-a38d-a0117c4b1f25";

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const finalObjet =
      objetChoice === "Autres" && autrePrecision.trim()
        ? `Autres: ${autrePrecision.trim()}`
        : objetChoice;

    try {
      if (WEB3FORMS_ACCESS_KEY) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `[${objetType}][${finalObjet}] Message de ${prenom} ${nom} via juliensaliou.com`,
            from_name: `${prenom} ${nom}`,
            name: `${prenom} ${nom}`,
            email: email,
            entreprise: entreprise || "Non précisée",
            profil: objetType,
            objet: finalObjet,
            message: message
          })
        });

        const result = await response.json().catch(() => null);
        if (!response.ok || !result?.success) {
          throw new Error(result?.message || "L'envoi du message a échoué.");
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      setIsSent(true);
      trackContactSubmit(finalObjet, objetType);
    } catch (err) {
      console.error("Erreur lors de l'envoi :", err);
      setSubmitError(
        "Impossible d'envoyer votre message pour le moment. Vérifiez votre connexion ou contactez-moi directement sur LinkedIn."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setIsSent(false);
    setSubmitError(null);
    setNom("");
    setPrenom("");
    setEmail("");
    setEntreprise("");
    setObjetType("Professionnel");
    setObjetChoice("Performance Industrielle");
    setAutrePrecision("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-center space-y-3">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold transition-colors ${
            objetType === "Professionnel"
              ? "bg-sky-50 border border-sky-200 text-sky-800"
              : "bg-emerald-50 border border-emerald-200 text-emerald-800"
          }`}>
            <MessageSquare className={`w-3.5 h-3.5 ${objetType === "Professionnel" ? "text-sky-600" : "text-emerald-600"}`} />
            <span>Contact & Échanges</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Prendre Contact
          </h1>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Pour toute demande d'échange, d'intervention ou de collaboration, complétez le formulaire ci-dessous.
          </p>
        </div>

        {/* Main Card Form */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
          {isSent ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                Message envoyé avec succès !
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Merci {prenom} {nom}. Votre message a bien été transmis. Je reviens vers vous dans les plus brefs délais.
              </p>
              <div className="pt-3 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Envoyer un autre message</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSendMessage} className="space-y-5">
              
              {/* Nom & Prénom */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-nom" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                    Nom <span className={objetType === "Professionnel" ? "text-sky-600" : "text-emerald-600"}>*</span>
                  </label>
                  <input
                    id="contact-nom"
                    type="text"
                    required
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    placeholder="Votre nom"
                    className={`w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                      objetType === "Professionnel" ? "focus:ring-sky-500 focus:border-sky-500" : "focus:ring-emerald-500 focus:border-emerald-500"
                    } focus:bg-white transition`}
                  />
                </div>

                <div>
                  <label htmlFor="contact-prenom" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                    Prénom <span className={objetType === "Professionnel" ? "text-sky-600" : "text-emerald-600"}>*</span>
                  </label>
                  <input
                    id="contact-prenom"
                    type="text"
                    required
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                    placeholder="Votre prénom"
                    className={`w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                      objetType === "Professionnel" ? "focus:ring-sky-500 focus:border-sky-500" : "focus:ring-emerald-500 focus:border-emerald-500"
                    } focus:bg-white transition`}
                  />
                </div>
              </div>

              {/* Adresse e-mail & Entreprise */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                    Adresse e-mail <span className={objetType === "Professionnel" ? "text-sky-600" : "text-emerald-600"}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre.email@domaine.com"
                    className={`w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                      objetType === "Professionnel" ? "focus:ring-sky-500 focus:border-sky-500" : "focus:ring-emerald-500 focus:border-emerald-500"
                    } focus:bg-white transition`}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="contact-entreprise" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider font-mono">
                      Entreprise
                    </label>
                    <span className="text-[11px] text-slate-400 font-mono">(Facultatif)</span>
                  </div>
                  <input
                    id="contact-entreprise"
                    type="text"
                    value={entreprise}
                    onChange={(e) => setEntreprise(e.target.value)}
                    placeholder="Structure ou société"
                    className={`w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                      objetType === "Professionnel" ? "focus:ring-sky-500 focus:border-sky-500" : "focus:ring-emerald-500 focus:border-emerald-500"
                    } focus:bg-white transition`}
                  />
                </div>
              </div>

              {/* Vous êtes : Professionnel / Particulier */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 font-mono">
                  Vous êtes <span className={objetType === "Professionnel" ? "text-sky-600" : "text-emerald-600"}>*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setObjetType("Professionnel")}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                      objetType === "Professionnel"
                        ? "bg-sky-600 border-sky-600 text-white shadow-sm"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-900"
                    }`}
                  >
                    <Building2 className={`w-4 h-4 ${objetType === "Professionnel" ? "text-white" : "text-sky-600"}`} />
                    <span>Professionnel</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setObjetType("Particulier")}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                      objetType === "Particulier"
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-900"
                    }`}
                  >
                    <User className={`w-4 h-4 ${objetType === "Particulier" ? "text-white" : "text-emerald-600"}`} />
                    <span>Particulier</span>
                  </button>
                </div>
              </div>

              {/* Objet : Champs prédéfinis */}
              <div>
                <label htmlFor="contact-objet" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 font-mono">
                  Objet <span className={objetType === "Professionnel" ? "text-sky-600" : "text-emerald-600"}>*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {PREDEFINED_OBJECTS.map((opt) => {
                    const isBlueTopic =
                      opt === "Performance Industrielle" ||
                      opt === "Transformation Digitale" ||
                      opt === "Création de solutions web SaaS" ||
                      (opt === "Autres" && objetType === "Professionnel");
                    const isSelected = objetChoice === opt;

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setObjetChoice(opt)}
                        className={`px-3 py-2.5 rounded-xl border text-xs font-medium text-left transition cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? isBlueTopic
                              ? "bg-sky-600 border-sky-600 text-white shadow-sm font-semibold"
                              : "bg-emerald-600 border-emerald-600 text-white shadow-sm font-semibold"
                            : isBlueTopic
                            ? "bg-slate-50 border-slate-200 text-slate-700 hover:bg-sky-50 hover:border-sky-300 hover:text-sky-900"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-900"
                        }`}
                      >
                        <span className="truncate">{opt}</span>
                        {isSelected && (
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ml-1.5 ${
                              isBlueTopic ? "bg-sky-200" : "bg-emerald-200"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Champ texte complémentaire si 'Autres' est sélectionné */}
                {objetChoice === "Autres" && (
                  <div className="mt-2.5">
                    <input
                      type="text"
                      value={autrePrecision}
                      onChange={(e) => setAutrePrecision(e.target.value)}
                      placeholder="Précisez votre demande ou sujet particulier..."
                      className={`w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                        objetType === "Professionnel" ? "focus:ring-sky-500 focus:border-sky-500" : "focus:ring-emerald-500 focus:border-emerald-500"
                      } focus:bg-white transition`}
                    />
                  </div>
                )}
              </div>

              {/* Votre message (champ libre) */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-mono">
                  Votre message (champ libre) <span className={objetType === "Professionnel" ? "text-sky-600" : "text-emerald-600"}>*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Bonjour Julien, je souhaite échanger avec vous concernant..."
                  className={`w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                    objetType === "Professionnel" ? "focus:ring-sky-500 focus:border-sky-500" : "focus:ring-emerald-500 focus:border-emerald-500"
                  } focus:bg-white transition leading-relaxed`}
                />
              </div>

              {/* Message d'erreur réseau / API */}
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Bouton Envoyer */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-6 ${
                    objetType === "Professionnel"
                      ? "bg-sky-600 hover:bg-sky-500"
                      : "bg-emerald-600 hover:bg-emerald-500"
                  } disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold rounded-xl text-xs tracking-wide uppercase transition shadow-md hover:shadow-lg cursor-pointer`}
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Envoi en cours..." : "Envoyer"}</span>
                </button>
              </div>

            </form>
          )}

          {/* Lien LinkedIn en bas du champ message */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center">
            <a
              href="https://www.linkedin.com/in/juliencr6/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 hover:text-sky-800 text-xs font-medium transition shadow-2xs group"
            >
              <Linkedin className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Retrouvez-moi également sur LinkedIn : <strong>linkedin.com/in/juliencr6</strong></span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 transition-colors" />
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
