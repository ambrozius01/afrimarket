"use client";

import { motion } from "framer-motion";
import { SectionShell } from "@/components/SectionShell";
import { roadmapSteps } from "@/lib/content";

export function RoadmapSection() {
  return (
    <SectionShell
      id="roadmap"
      eyebrow="Roadmap"
      title="Une progression claire pour transformer l’ambition en réalité."
      description="Nous construisons la plateforme étape par étape, avec une logique de validation et d’échelle."
    >
      <div className="grid gap-4 lg:grid-cols-5">
        {roadmapSteps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.06 }}
            className="rounded-[1.6rem] border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              {index + 1}
            </div>
            <h3 className="text-lg font-semibold text-slate-950">{step.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
