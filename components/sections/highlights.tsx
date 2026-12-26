"use client";

import { motion } from "motion/react";
import { useContent } from "@/components/i18n/locale-provider";
import { VIEWPORT_ONCE } from "@/animations/scroll-animations";

export function Highlights({ id }: { id: "news" | "honours" }) {
  const { news, awards, locale } = useContent();
  const fr = locale === "fr";
  const recent = id === "news";
  return (
    <section id={id} className="c-space mt-16">
      <h2 className="text-eyebrow">
        {recent
          ? fr
            ? "Actualités"
            : "News / Highlights"
          : fr
            ? "Distinctions et concours"
            : "Honours, Awards & Competitions"}
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {(recent ? news : awards).map(([title, detail]) => (
          <motion.article
            key={title}
            className="glass gradient-border p-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
          >
            <h3 className="font-semibold text-aqua">{title}</h3>
            <p className="mt-2 leading-relaxed text-neutral-300">{detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
