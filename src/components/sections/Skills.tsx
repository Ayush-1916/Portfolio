"use client";

import { SectionTitle } from "@/components/layout/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { Sparkles, Brain, Code, Server, Wrench } from "lucide-react";

export function Skills() {
    const categories = [
        {
    title: "Machine Learning & AI",
    icon: <Brain size={24} />,
    skills: [
        "Deep Learning",
        "Computer Vision",
        "Generative AI",
        "Langchain",
        "PyTorch",
        "Scikit-learn",
        "Transformers",
        "Pandas",
        "NumPy"
    ]
},
{
    title: "Programming",
    icon: <Code size={24} />,
    skills: [
        "Python",
        "SQL",
        "java",
        "C",
        "JavaScript",
        "Bash"
    ]
},
{
    title: "Backend & Deployment",
    icon: <Server size={24} />,
    skills: [
        "FastAPI",
        "Flask",
        "REST APIs",
        "Docker",
        "CI/CD",
        "AWS",
        "Model Deployment"
    ]
},
{
    title: "Data & Tools",
    icon: <Wrench size={24} />,
    skills: [
        "ETL Pipelines",
        "Alteryx Designer",
        "Git",
        "Linux",
        "Jupyter Notebook",
        "MySQL"
    ]
}
    ];

    return (
        <section id="skills" className="py-20 px-6 md:px-24 max-w-7xl mx-auto">
            <SectionTitle title="Technical Skills" number="4" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {categories.map((category, index) => (
                    <GlassCard key={category.title} className="h-full">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="flex items-center gap-3 mb-6 text-cyan-400">
                                {category.icon}
                                <h3 className="text-xl font-bold text-slate-100">{category.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {category.skills.map(skill => (
                                    <Badge key={skill} variant="glow" large>
                                        {skill}
                                    </Badge>
                                ))}
                            </div>
                        </motion.div>
                    </GlassCard>
                ))}
            </div>

            <div className="mt-12 text-center">
                <p className="text-slate-400 font-mono text-sm flex items-center justify-center gap-2">
                    <Sparkles size={16} className="text-purple-400" />
                    Always learning and exploring new technologies.
                </p>
            </div>
        </section>
    );
}
