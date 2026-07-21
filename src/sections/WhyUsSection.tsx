"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Layers3, Rocket, Sparkles } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";

const compare = [
  {
    title: "Simplicité",
    text: "Une expérience pensée pour les équipes comme pour les partenaires.",
    icon: Sparkles,
  },
  {
    title: "Fiabilité",
    text: "Des process structurés, traçables et prêts à l’échelle.",
    icon: CheckCircle2,
  },
  {
    title: "Portée mondiale",
    text: "Un réseau souple avec une visibilité internationale immédiate.",
    icon: Layers3,
  },
  {
    title: "Technologie moderne",
    text: "Une stack robuste pour des opérations fluides et sécurisées.",
    icon: Rocket,
  },
];

export function WhyUsSection() {
  return (
    <SectionShell
      id="why-us"
      eyebrow="Pourquoi nous ?"
      title="Une approche plus claire que les solutions traditionnelles."
      description="Nous unifions les attentes des vendeurs, des acheteurs, des financeurs et des logisticiens sur une même interface."
    >
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white">
          <p className="text-sm uppercase tracking-[0.25em] text-emerald-400">Comparaison</p>
          <h3 className="mt-3 text-2xl font-semibold">Traditionnel vs AFRIMARKET</h3>
          <p className="mt-4 text-slate-400">
            Les modèles classiques demandent trop d’intermédiaires et trop de temps. Notre couche
            digitale réduit la friction à chaque étape.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {compare.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Icon size={18} />
                </div>
                <h4 className="text-lg font-semibold text-slate-950">{item.title}</h4>
                <p className="mt-2 text-slate-600">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
