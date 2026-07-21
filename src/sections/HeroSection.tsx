"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Globe2, ShieldCheck, TrendingUp } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.14),_transparent_32%),linear-gradient(135deg,_#f8fff9_0%,_#f7f9ff_55%,_#fef8ee_100%)]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 sm:px-8 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-medium text-emerald-700 backdrop-blur">
              <ShieldCheck size={16} />
              Infrastructure de commerce international premium
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-7xl">
              Faire de l’Afrique la prochaine grande vitrine du commerce mondial.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 sm:text-xl">
              AFRIMARKET connecte les vendeurs africains aux acheteurs internationaux avec une
              expérience de confiance, de sécurité et d’échelle.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#solution"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Découvrir le projet <ArrowRight size={16} />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-700 backdrop-blur transition hover:border-slate-400"
              >
                Nous contacter
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Globe2 size={16} className="text-emerald-600" />
                Marchés mondiaux
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-emerald-600" />
                Croissance mesurable
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-emerald-500/20 blur-3xl" />
            <div className="rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_40px_120px_rgba(15,23,42,0.12)] backdrop-blur-xl">
              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-6 text-white">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Flux international</p>
                    <p className="text-xl font-semibold">AFRIMARKET Network</p>
                  </div>
                  <div className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
                    Live
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["Vendeurs", "3.2k+"],
                    ["Pays", "42"],
                    ["Produits", "180k"],
                    ["Commandes", "96k"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <p className="text-sm text-slate-400">{label}</p>
                      <p className="mt-1 text-2xl font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Paiements sécurisés</p>
                  <p className="mt-1 text-lg font-semibold text-slate-950">Multi-devises</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Logistique fiable</p>
                  <p className="mt-1 text-lg font-semibold text-slate-950">Suivi intelligent</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
