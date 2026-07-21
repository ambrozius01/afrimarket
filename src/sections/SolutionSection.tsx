"use client";

import { motion } from "framer-motion";
import { ArrowDown, CreditCard, HandCoins, PackageCheck, Send } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";

const flow = [
  { title: "Vendeur", icon: HandCoins },
  { title: "Marketplace", icon: PackageCheck },
  { title: "Paiement", icon: CreditCard },
  { title: "Logistique", icon: Send },
  { title: "Client", icon: HandCoins },
];

export function SolutionSection() {
  return (
    <SectionShell
      id="solution"
      eyebrow="Notre solution"
      title="Une plateforme qui simplifie l’ensemble du parcours d’export."
      description="Chaque étape est pensée pour créer de la confiance entre production, transaction et livraison."
    >
      <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_30px_80px_rgba(15,23,42,0.16)]">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {flow.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08 }}
                className="flex flex-1 flex-col items-center text-center"
              >
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-emerald-300">
                  <Icon size={20} />
                </div>
                <p className="text-lg font-semibold">{item.title}</p>
                {index < flow.length - 1 ? (
                  <div className="mt-4 hidden text-slate-400 md:block">
                    <ArrowDown size={18} />
                  </div>
                ) : null}
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
