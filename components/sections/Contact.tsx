"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO } from "@/lib/data";

export default function Contact() {
    const { t, language } = useLanguage();
    const isSpanish = language === "es";

    return (
        <section id="contact" className="py-20 relative">
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/50 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <h2 className="text-4xl font-bold mb-4">{t.contact.title}</h2>
                    <p className="text-gray-400 max-w-xl mx-auto">{t.contact.subtitle}</p>
                </motion.div>

                <div className="max-w-2xl mx-auto glass-card p-8 rounded-2xl border border-white/10 text-center">
                    <p className="text-gray-300 mb-2">{isSpanish ? "Disponible para oportunidades remotas de tiempo completo como Ingeniero Full-Stack." : "Open to remote full-time opportunities as a Full-Stack Engineer."}</p>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-primary hover:underline text-lg font-semibold">
                        {isSpanish ? "Correo:" : "Email:"} {PERSONAL_INFO.email}
                    </a>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <a href={isSpanish ? PERSONAL_INFO.resumeEs : PERSONAL_INFO.resumeEn} download target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 transition">{isSpanish ? "Descargar CV" : "Download CV"}</a>
                        <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 transition">LinkedIn</a>
                        <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 transition">GitHub</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
