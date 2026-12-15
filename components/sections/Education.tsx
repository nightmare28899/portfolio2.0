"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Education() {
  const { language } = useLanguage();
  const isSpanish = language === "es";

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-5xl mx-auto glass-card rounded-2xl p-6 md:p-8 border border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <BriefcaseBusiness className="text-primary" aria-hidden="true" />
            <h2 className="text-3xl font-bold">{isSpanish ? "Experiencia y liderazgo" : "Experience & leadership"}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-primary font-semibold mb-2">{isSpanish ? "Rol actual · Gobierno" : "Current role · Government"}</p>
              <h3 className="text-xl font-bold mb-3">{isSpanish ? "Product Owner e Ingeniero Full-Stack" : "Product Owner & Full-Stack Engineer"}</h3>
              <p className="text-gray-300 leading-relaxed">{isSpanish ? "Lidero varios productos y desarrollos digitales, conectando las necesidades de negocio con la ejecución técnica de los equipos." : "I lead multiple digital products and software initiatives, connecting business needs with the technical execution of development teams."}</p>
            </div>
            <ul className="space-y-3 text-gray-300">
              {(isSpanish ? ["Defino prioridades, alcance y roadmap con stakeholders.", "Coordino equipos de desarrollo y doy seguimiento a entregas, riesgos y dependencias.", "Participo en arquitectura, revisión de código y decisiones técnicas.", "Aseguro que los productos sean mantenibles, medibles y orientados a usuarios reales."] : ["Define priorities, scope, and roadmaps with stakeholders.", "Coordinate development teams and track delivery, risks, and dependencies.", "Contribute to architecture, code reviews, and technical decisions.", "Keep products maintainable, measurable, and focused on real user needs."]).map((item) => <li key={item} className="flex gap-2"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />{item}</li>)}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
