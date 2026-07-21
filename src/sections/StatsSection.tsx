"use client";

import { motion } from "framer-motion";
import { SectionShell } from "@/components/SectionShell";
import { siteConfig } from "@/lib/content";

export function StatsSection() {
  return (
    <SectionShell
      id="stats"
      eyebrow="Chiffres"
      title="Des indicateurs pensés pour inspirer confiance et ambition."
      description="Les chiffres ci-dessous sont faciles à modifier pour refléter la trajectoire réelle du projet."
      align="center"
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {siteConfig.stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.06 }}
            className="rounded-[1.75rem] border border-slate-200 bg-white p-8 text-center shadow-sm"
          >
            <p className="text-4xl font-semibold tracking-tight text-slate-950">{stat.value}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
