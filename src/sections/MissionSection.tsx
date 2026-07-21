"use client";

import { motion } from "framer-motion";
import { Compass, Handshake, Sparkles } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";

const values = [
  { title: "Confiance", text: "Des échanges sécurisés, transparents et pensés pour durer." },
  { title: "Échelle", text: "Un modèle conçu pour grandir sans perdre en qualité." },
  { title: "Impact", text: "Des opportunités économiques réelles pour chaque acteur du réseau." },
];

export function MissionSection() {
  return (
    <SectionShell
      id="mission"
      eyebrow="Notre mission"
      title="Connecter les vendeurs africains au marché mondial sans compromis sur l’excellence."
      description="Nous voulons transformer un commerce trop fragmenté en un réseau fiable, visible et intelligent."
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm"
        >
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <Compass size={20} />
          </div>
          <h3 className="text-2xl font-semibold text-slate-950">Une vision claire</h3>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            AFRIMARKET ambitionne de devenir la référence africaine du commerce international,
            en rendant les exportations accessibles, fiables et visibles pour les entreprises de
            demain.
          </p>
        </motion.div>
        <div className="grid gap-4">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
                  {index === 0 ? <Handshake size={18} /> : <Sparkles size={18} />}
                </div>
                <h4 className="text-lg font-semibold text-slate-950">{value.title}</h4>
              </div>
              <p className="text-slate-600">{value.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
