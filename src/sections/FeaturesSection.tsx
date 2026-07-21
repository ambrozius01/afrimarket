"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { features } from "@/lib/content";

export function FeaturesSection() {
  return (
    <SectionShell
      id="features"
      eyebrow="Fonctionnalités"
      title="Une plateforme pensée comme une infrastructure de confiance."
      description="Chaque module est conçu pour accélérer la croissance sans sacrifier la qualité de l’expérience."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = Icons[feature.icon as keyof typeof Icons] as typeof Icons.Store;
          return (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <Icon size={20} />
              </div>
              <h3 className="text-xl font-semibold text-slate-950">{feature.title}</h3>
              <p className="mt-3 text-slate-600">{feature.description}</p>
            </motion.article>
          );
        })}
      </div>
    </SectionShell>
  );
}
