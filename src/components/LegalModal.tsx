import React, { useEffect } from "react";
import { X, Shield, Scale } from "lucide-react";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToContact?: () => void;
}

export default function LegalModal({ isOpen, onClose, onNavigateToContact }: LegalModalProps) {
  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-neutral-950/75 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-2xl text-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-emerald-600 shrink-0" />
            <h2 id="legal-modal-title" className="text-base sm:text-lg font-bold text-slate-900">
              Mentions légales & Confidentialité
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les mentions légales"
            title="Fermer (Échap)"
            className="p-1.5 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 space-y-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <section className="space-y-1.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              1. Éditeur du site
            </h3>
            <p>
              Le présent site est édité à titre professionnel et personnel par <strong>Julien Saliou</strong>, Ingénieur Généraliste, Consultant en Performance Industrielle & Énergétique et créateur de solutions web.
            </p>
            <p>
              Contact : via le{" "}
              {onNavigateToContact ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateToContact();
                  }}
                  className="text-emerald-700 font-semibold underline hover:text-emerald-800 cursor-pointer"
                >
                  formulaire de contact
                </button>
              ) : (
                <span>formulaire de contact</span>
              )}{" "}
              ou sur{" "}
              <a
                href="https://www.linkedin.com/in/juliencr6/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 font-semibold underline hover:text-sky-800"
              >
                LinkedIn
              </a>.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              2. Propriété intellectuelle
            </h3>
            <p>
              L'ensemble des contenus présents sur ce site (textes, visuels, schémas, simulateurs et code) est la propriété exclusive de Julien Saliou, sauf mentions contraires relatives aux marques et logos de clients cités à titre de références professionnelles. Toute reproduction non autorisée est interdite.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              <span>3. Données personnelles (RGPD)</span>
            </h3>
            <p>
              Les informations saisies dans le formulaire de contact (nom, prénom, adresse e-mail, entreprise et message) sont transmises via le service sécurisé <strong>Web3Forms</strong> dans l'unique but de répondre à votre demande. Elles ne sont ni cédées ni revendues à des tiers et sont conservées uniquement pendant la durée nécessaire au traitement de l'échange.
            </p>
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles en utilisant le formulaire de contact.
            </p>
          </section>

          <section className="space-y-1.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              4. Cookies & mesure d'audience
            </h3>
            <p>
              Ce site utilise <strong>Google Analytics 4</strong> exclusivement si vous y consentez explicitement via le bandeau cookies. En cas de refus, aucun cookie publicitaire ou de suivi analytique n'est activé. Vous pouvez modifier votre choix à tout moment grâce au bouton « Gestion des cookies » en bas d'écran.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
