"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { faqs } from "@/lib/content";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SectionShell
      id="faq"
      eyebrow="FAQ"
      title="Questions fréquentes autour du modèle et de la plateforme."
      description="Tout ce que les visiteurs, partenaires et investisseurs veulent comprendre rapidement."
    >
      <div className="mx-auto max-w-3xl space-y-4">
        {faqs.map((item, index) => (
          <div key={item.question} className="rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-sm">
            <button
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setOpen(open === index ? null : index)}
            >
              <span className="text-lg font-semibold text-slate-950">{item.question}</span>
              <ChevronDown
                className={`shrink-0 transition ${open === index ? "rotate-180" : ""}`}
                size={18}
              />
            </button>
            <AnimatePresence initial={false}>
              {open === index ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="mt-4 text-slate-600">{item.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
