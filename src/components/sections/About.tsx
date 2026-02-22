"use client";


import { SectionTitle } from "@/components/layout/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { motion } from "framer-motion";
import Image from "next/image";

export function About() {
    const skills = [
        "Python", "GenAI", "PyTorch", "OpenCV", "Scikit-learn",
        "Docker", "FastAPI", "AWS", "Git", "SQL"
    ];

    return (
        <section id="about" className="py-20 px-6 md:px-24 max-w-7xl mx-auto">
            <SectionTitle title="About Me" number="1" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="text-slate-400 space-y-4 text-lg leading-relaxed">
                        <p>
                            I am an AI/ML Engineer focused on building production-grade intelligent systems that translate research concepts into deployable solutions. My work centers on designing reliable, scalable models that operate effectively in real-world environments.
                        </p>
                        <p>
                            I have experience developing computer vision systems and predictive maintenance solutions, with emphasis on model optimization, performance evaluation, and end-to-end deployment. I work across the full lifecycle — from data preprocessing and architecture design to inference tuning and system integration.
                        </p>
                        <p>
                            Alongside classical machine learning, I am actively expanding my expertise in Generative AI and large language models, exploring how foundation models can be adapted, evaluated, and integrated into practical applications at scale.
                        </p>

                        <div className="pt-6">
                            <h3 className="text-slate-100 font-bold mb-4">Core Technologies:</h3>
                            <ul className="grid grid-cols-2 gap-2 text-sm font-mono">
                                {skills.map((skill) => (
                                    <li key={skill} className="flex items-center text-slate-400">
                                        <span className="text-cyan-400 mr-2">▹</span> {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative group mx-auto md:mx-0 w-fit"
                >
                    <div className="absolute inset-0 bg-cyan-400 rounded-lg translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300" />
                    <div className="relative z-10 w-64 h-96 md:w-80 md:h-[28rem] bg-slate-800 rounded-xl overflow-hidden border-2 border-slate-700 transition-all duration-300">
                        {/* Placeholder for user image */}
                        <Image src="/profile.jpg" alt="Ayush Koge" fill className="object-cover object-top" />
                        {/* <Image src="/profile.png" alt="Ayush Koge" fill className="object-cover" /> */}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
