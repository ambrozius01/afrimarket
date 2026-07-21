"use client";

import { motion } from "framer-motion";

type SectionShellProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  align?: "left" | "center";
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  align = "left",
}: SectionShellProps) {
  return (
    <section id={id} className="mx-auto flex w-full max-w-7xl flex-col px-6 py-24 sm:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className={`mb-12 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
      >
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
        ) : null}
      </motion.div>
      {children}
    </section>
  );
}
