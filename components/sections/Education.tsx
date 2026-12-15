"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Education() {
  const { language } = useLanguage();
  const isSpanish = language === "es";

  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mx-auto glass-card rounded-2xl p-6 border border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="text-primary" aria-hidden="true" />
            <h2 className="text-3xl font-bold">{isSpanish ? "Educación" : "Education"}</h2>
          </div>
          <p className="text-gray-300">{isSpanish ? "[TODO: carrera, institución, año]" : "[TODO: degree, institution, year]"}</p>
        </motion.div>
      </div>
    </section>
  );
}
