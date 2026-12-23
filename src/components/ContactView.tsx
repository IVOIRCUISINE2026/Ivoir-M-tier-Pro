import React from 'react';
import { Award, BookOpen, MessageCircle, Phone, UserCheck } from 'lucide-react';
import { AppRoute } from '../types/curriculum';

interface ContactViewProps {
  onNavigate: (route: AppRoute) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="max-w-2xl mb-10">
        <p className="text-sm font-semibold text-orange-600 mb-2">
          À propos de Ivoir’Métier Pro
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
          Conception & contact officiel
        </h1>
        <p className="text-base text-zinc-600 mt-3 leading-relaxed">
          Ivoir’Métier Pro a été conçu pour offrir à chaque jeune, artisan et entrepreneur un accès structuré à dix métiers pratiques porteurs d’emploi en Côte d’Ivoire et en Afrique de l’Ouest.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="rounded-2xl border border-zinc-200 bg-white p-7 space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-600 text-white flex items-center justify-center shrink-0">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-zinc-500">Conception & Direction</p>
              <h2 className="font-display text-xl font-bold text-zinc-900">
                Jean Cyrille Ahoret
              </h2>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-100 space-y-3 text-sm">
            <a
              href="tel:+2250704002387"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-50 hover:bg-orange-50 text-zinc-900 transition-colors"
            >
              <Phone className="w-5 h-5 text-orange-600 shrink-0" />
              <div>
                <p className="text-xs text-zinc-500">Téléphone direct</p>
                <p className="font-mono font-semibold">00225 0704002387</p>
              </div>
            </a>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'subscription' })}
              className="w-full text-left flex items-center gap-3 p-3.5 rounded-xl bg-orange-50 hover:bg-orange-100/80 text-orange-950 transition-colors cursor-pointer"
            >
              <Phone className="w-5 h-5 text-orange-600 shrink-0" />
              <div>
                <p className="text-xs text-orange-800">Paiement abonnement Wave</p>
                <p className="font-mono font-semibold">0704002487</p>
              </div>
            </button>

            <a
              href="https://wa.me/2250704002387"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 text-emerald-950 transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-emerald-700 shrink-0" />
              <div>
                <p className="text-xs text-emerald-800">Écrire sur WhatsApp</p>
                <p className="font-mono font-semibold">+225 07 04 00 23 87</p>
              </div>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-zinc-900">
              Notre méthode pédagogique
            </h2>
            <ul className="space-y-3 text-sm text-zinc-700">
              <li className="flex items-start gap-2.5">
                <BookOpen className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>
                  Des chapitres progressifs illustrés par des photos annotées et schémas techniques clairs.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Award className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>
                  Un système rigoureux où le certificat de formation n’est débloqué qu’après validation complète des cours, exercices, devoirs et quiz.
                </span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="mt-6 w-full py-3 rounded-xl bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-colors cursor-pointer"
          >
            Explorer les 10 formations
          </button>
        </div>
      </div>
    </div>
  );
};
