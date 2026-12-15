"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const experienceItems = [
  {
    role: "Full-Stack Developer",
    company: "Government Digital Platforms (Michoacán)",
    dates: "[Add exact dates]",
    responsibilities: [
      "Built and maintained business-critical platforms used by public institutions.",
      "Implemented role-based workflows, secure authentication flows, and validation layers.",
      "Collaborated with stakeholders to refine requirements and deliver production-ready releases."
    ],
    achievements: [
      "Improved internal workflows by replacing manual processes with a centralized digital platform.",
      "Enabled better operational oversight through centralized reporting and data visibility."
    ]
  },
  {
    role: "Mobile & Frontend Engineer",
    company: "Consumer Mobile Products",
    dates: "[Add exact dates]",
    responsibilities: [
      "Developed cross-platform mobile applications with React Native and TypeScript.",
      "Integrated APIs and optimized app performance for real-world usage spikes.",
      "Worked with cross-functional teams across product, design, and backend."
    ],
    achievements: [
      "Delivered production features used by active mobile users.",
      "Improved maintainability through modular architecture and reusable components."
    ]
  }
];

export default function ExperienceTimeline() {
  const { language } = useLanguage();
  const isSpanish = language === "es";
  const title = isSpanish ? "Experiencia profesional" : "Professional Experience";
  const description = isSpanish
    ? "Trayectoria de trabajo orientado a producto en desarrollo web y móvil, con énfasis en arquitectura mantenible, entregas confiables e impacto de negocio."
    : "Timeline of product-focused work across web and mobile development, with an emphasis on maintainable architecture, delivery reliability, and business impact.";
  const items = isSpanish ? experienceItems.map((item) => ({
    ...item,
    role: item.role === "Full-Stack Developer" ? "Desarrollador Full-Stack" : "Ingeniero Mobile y Frontend",
    company: item.company === "Government Digital Platforms (Michoacán)" ? "Plataformas Digitales Gubernamentales (Michoacán)" : "Productos Móviles de Consumo",
    responsibilities: item.responsibilities.map((point) => point === "Built and maintained business-critical platforms used by public institutions." ? "Construí y mantuve plataformas críticas para instituciones públicas." : point === "Developed cross-platform mobile applications with React Native and TypeScript." ? "Desarrollé aplicaciones móviles multiplataforma con React Native y TypeScript." : point),
  })) : experienceItems;
  return (
    <section id="experience" className="py-20 bg-black/10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold mb-4">{title}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {description}
          </p>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="space-y-8">
          {items.map((item, index) => (
            <motion.article
              key={`${item.role}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 border border-white/10"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                <h3 className="text-2xl font-semibold">{item.role}</h3>
                <span className="text-sm text-gray-400">{item.dates}</span>
              </div>
              <p className="text-primary font-medium mb-4">{item.company}</p>

              <h4 className="font-semibold mb-2">{isSpanish ? "Responsabilidades" : "Responsibilities"}</h4>
              <ul className="list-disc pl-6 text-gray-300 space-y-1 mb-4">
                {item.responsibilities.map((point) => <li key={point}>{point}</li>)}
              </ul>

              <h4 className="font-semibold mb-2">{isSpanish ? "Logros clave" : "Key achievements"}</h4>
              <ul className="list-disc pl-6 text-gray-300 space-y-1">
                {item.achievements.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
