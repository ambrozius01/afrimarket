"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Globe2, TrendingUp } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";

const pillars = [
  { title: "Référence africaine", text: "Créer la vitrine technologique de référence pour le commerce international africain.", icon: Building2 },
  { title: "Exportations", text: "Développer des corridors plus fluides et des opportunités durables.", icon: Globe2 },
  { title: "Opportunités", text: "Créer des emplois, des revenus et une vraie visibilité économique.", icon: TrendingUp },
];

export function VisionSection() {
  return (
    <SectionShell
      id="vision"
      eyebrow="Vision"
      title="Construire la base d’un commerce international plus juste, plus rapide et plus visible."
      description="Notre ambition est de faire naître une nouvelle génération d’échanges africains à l’échelle mondiale."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-emerald-50 to-white p-8"
        >
          <p className="text-sm uppercase tracking-[0.25em] text-emerald-600">Objectifs</p>
          <h3 className="mt-3 text-3xl font-semibold text-slate-950">Créer la référence africaine du commerce international.</h3>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            À travers une infrastructure de qualité, AFRIMARKET rend les échanges plus accessibles,
            plus rapides et plus durables pour les entreprises d’aujourd’hui et de demain.
          </p>
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-950">
            Rejoindre la vision <ArrowUpRight size={16} />
          </a>
        </motion.div>
        <div className="grid gap-4">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
                  <Icon size={18} />
                </div>
                <h4 className="text-lg font-semibold text-slate-950">{pillar.title}</h4>
                <p className="mt-2 text-slate-600">{pillar.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
