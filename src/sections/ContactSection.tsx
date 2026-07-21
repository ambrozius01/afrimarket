"use client";

import { motion } from "framer-motion";
import { Globe2, Mail, Send, Sparkles } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Globe2 },
  { label: "Twitter", href: "https://www.twitter.com", icon: Sparkles },
  { label: "Instagram", href: "https://www.instagram.com", icon: Send },
];

export function ContactSection() {
  return (
    <SectionShell
      id="contact"
      eyebrow="Contact"
      title="Prêt à construire la prochaine étape du commerce international ?"
      description="Nous accueillons les partenaires, investisseurs et équipes qui veulent contribuer à une Afrique plus connectée."
    >
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white"
        >
          <p className="text-sm uppercase tracking-[0.25em] text-emerald-400">Réseaux</p>
          <h3 className="mt-3 text-2xl font-semibold">Nous rejoindre</h3>
          <p className="mt-4 text-slate-400">
            Écrivez-nous pour discuter de partenariat, de financement ou de collaboration stratégique.
          </p>
          <div className="mt-8 space-y-3">
            <a href="mailto:contact@afrimarket.com" className="flex items-center gap-3 text-slate-300">
              <Mail size={18} />
              contact@afrimarket.com
            </a>
            <div className="flex flex-wrap gap-3 pt-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 transition hover:bg-white/20"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Nom
              <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="Votre nom" />
            </label>
            <label className="text-sm font-medium text-slate-700">
              Email
              <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="vous@entreprise.com" />
            </label>
          </div>
          <label className="mt-4 block text-sm font-medium text-slate-700">
            Sujet
            <input className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="Partenariat / Investissement" />
          </label>
          <label className="mt-4 block text-sm font-medium text-slate-700">
            Message
            <textarea className="mt-2 min-h-32 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none ring-0" placeholder="Expliquez votre projet ou votre intérêt." />
          </label>
          <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Envoyer <Send size={16} />
          </button>
        </motion.form>
      </div>
    </SectionShell>
  );
}
