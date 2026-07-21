"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Globe, PackageOpen } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";

const painPoints = [
  {
    title: "Pour les vendeurs africains",
    description: "Des canaux fragmentés, peu d’outils de confiance et des obstacles à l’accès aux acheteurs étrangers.",
    icon: PackageOpen,
  },
  {
    title: "Pour les acheteurs internationaux",
    description: "Un manque de visibilité, de traçabilité et de garanties sur la qualité et la fiabilité des fournisseurs.",
    icon: Globe,
  },
];

export function ProblemSection() {
  return (
    <SectionShell
      id="problem"
      eyebrow="Le problème"
      title="Le commerce international reste trop complexe pour les acteurs les plus prometteurs."
      description="Les opportunités sont réelles, mais l’infrastructure manque encore de clarté, d’échelle et de confiance."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {painPoints.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-[2rem] border border-amber-100 bg-gradient-to-br from-amber-50 to-white p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-amber-600 shadow-sm">
                <Icon size={20} />
              </div>
              <h3 className="text-2xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-4 text-lg leading-8 text-slate-600">{item.description}</p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-amber-700">
                <AlertTriangle size={16} />
                Une friction coûteuse à chaque étape
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}
