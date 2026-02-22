"use client";

import { SectionTitle } from "@/components/layout/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";

const experiences = [
    {
        role: "AI/ML Engineer",
        company: "Kody Technolab",
        period: "April 2025 - Present",
        description: [
            "Developed a real-time Fight Detection system using deep learning architectures and OpenCV, optimizing inference performance for live surveillance streams.",
            "Designed and trained a Gender Detection model for demographic analytics in retail environments, focusing on model accuracy, robustness, and deployment readiness.",
            "Implemented a Dwell Time Monitoring system with object tracking pipelines to analyze customer behavior and improve spatial layout decisions.",
            "Collaborated with cross-functional teams to deploy models on edge devices."
        ],
        skills: ["Python", "Machine Learning", "OpenCV", "Deep Learning", "Edge AI"]
    },
    {
        role: "Data Analyst",
        company: "Alteryx",
        period: "Apr 2024 - July 2024",
        description: [
            "Completed hands-on training in data preparation, transformation, and workflow automation using Alteryx Designer.",
            "Built end-to-end data pipelines involving data cleansing, joins, aggregations, and reporting workflows.",
            "Applied analytical techniques to derive structured insights from raw datasets using visual workflow design.",
            "Earned the Alteryx Designer Core Certification upon successful completion of the program."
        ],
        skills: ["Alteryx Designer", "Data Preparation", "ETL Pipelines", "Data Transformation", "Workflow Automation", "Reporting & Analytics"]
    }
];

export function Experience() {
    return (
        <section id="experience" className="py-20 px-6 md:px-24 max-w-5xl mx-auto">
            <SectionTitle title="Experience" number="2" />

            <div className="space-y-12 relative border-l border-slate-700 ml-3 md:ml-6 pl-8 md:pl-12">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative"
                    >
                        <span className="absolute -left-[45px] md:-left-[61px] top-0 flex items-center justify-center w-8 h-8 rounded-full bg-navy border-2 border-cyan-400 text-cyan-400">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
                        </span>

                        <GlassCard className="p-8">
                            <header className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-100">{exp.role}</h3>
                                    <p className="text-cyan-400 font-mono text-sm">{exp.company}</p>
                                </div>
                                <span className="text-slate-400 font-mono text-xs mt-2 md:mt-0 bg-slate-800 px-3 py-1 rounded-full w-fit">
                                    {exp.period}
                                </span>
                            </header>

                            <ul className="space-y-2 mb-6">
                                {exp.description.map((item, i) => (
                                    <li key={i} className="flex items-start text-slate-400 text-sm">
                                        <span className="text-cyan-400 mr-2 mt-1">▹</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2">
                                {exp.skills.map(skill => (
                                    <Badge key={skill} variant="outline">{skill}</Badge>
                                ))}
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
