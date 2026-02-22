"use client";

import { SectionTitle } from "@/components/layout/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ExternalLink, Github, BarChart2 } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
    {
    title: "AI Resume Intelligence",
    description: "End-to-end AI-powered resume evaluation system that analyzes resume and job description alignment using semantic embeddings, skill matching, and experience scoring. Built with a production-ready FastAPI backend and a real-time interactive dashboard for structured ATS insights.",
    tech: ["Python", "FastAPI", "Gemini API", "Scikit-learn", "Next.js"],
    metrics: "Semantic Embeddings • Weighted ATS Scoring • Structured AI Feedback",
    image: "/resume.jpg",
    github: "https://github.com/Ayush-1916/ai-resume-intelligence.git",
    demo: "https://ai-resume-intelligence-psi.vercel.app/"
    },
    {
        title: "Dwell Time Monitoring",
        description: "Real-time computer vision system that detects and tracks individuals to measure per-person dwell time and camera-facing duration. Integrates object detection, multi-object tracking, and facial landmark–based orientation estimation to generate behavioral analytics from video streams.",
        tech: ["Python","EfficientDet","MediaPipe FaceMesh","OpenCV"],
        metrics: "Improved Store Efficiency by 25% • Stable Tracking",
        image: "/dwell.png", // Placeholder
        github: "https://github.com/Ayush-1916/Dwell_time_Monitoring_System.git",
        demo: "#"
    },
    {
        title: "Gender Detection Model",
        description: "Developed a real-time gender classification system using MediaPipe for face detection and a custom CNN trained on 45,000 labeled face images. The model performs binary classification (Male/Female) with on-the-fly data augmentation, batch normalization, and dropout for improved generalization. Designed for integration into real-time surveillance and retail analytics systems.",
        tech: ["Python", "TensorFlow", "MediaPipe", "OpenCV", "Scikit-learn"],
        metrics: "92% Validation Accuracy • Real Time processing",
        image: "/gender.jpeg", // Placeholder
        github: "https://github.com/Ayush-1916/Gender-Detection-System.git"
    },
    {
        title: "Bearing Fault Diagnosis",
        description: "Predictive maintenance system for detecting bearing faults using vibration signal data. Includes signal preprocessing, feature extraction, and classification to identify fault conditions such as inner, outer or roller element and indicate machine health status.",
        tech: ["Python", "Predictive modelling", "Signal Processing"],
        metrics: "Accurate Fault Classification • Clear Health Status Output",
        image: "/bearingd.png", // Placeholder
        github: "https://github.com/Ayush-1916/Bearing_fault_prediction.git",
        demo: "#"
    }
];

export function Projects() {
    return (
        <section id="projects" className="py-20 px-6 md:px-24 max-w-7xl mx-auto">
            <SectionTitle title="Featured Projects" number="3" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {projects.map((project, index) => (
                    <GlassCard key={index} className="group h-full flex flex-col justify-between">
                        <div>
                            <div className="relative h-50 w-full mb-6 rounded-lg overflow-hidden border border-slate-700">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover object-center"
                                />

    {/* <div className="absolute inset-0 flex items-center justify-center text-white text-sm bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Link href="https://github.com/Ayush-1916" target="_blank">
            View Project
        </Link>
    </div> */}
</div>

                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                                    {project.title}
                                </h3>
                                <div className="flex gap-2">
                                    <a href={project.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400">
                                        <Github size={20} />
                                    </a>
                                    {project.demo && project.demo !== "#" && (
                                    <a href={project.demo} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400">
                                        <ExternalLink size={20} />
                                    </a>
                                    )}
                                </div>
                            </div>

                            <div className="mb-4">
                                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                                    {project.description}
                                </p>
                                <div className="flex items-center gap-2 text-purple-400 text-xs font-mono mb-4 bg-purple-500/5 p-2 rounded w-fit border border-purple-500/20">
                                    <BarChart2 size={14} />
                                    {project.metrics}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-auto">
                            {project.tech.map(t => (
                                <Badge key={t} variant="filled" className="text-xs">
                                    {t}
                                </Badge>
                            ))}
                        </div>
                    </GlassCard>
                ))}
            </div>

            <div className="mt-12 text-center">
                <Link href="https://github.com/Ayush-1916" target="_blank">
                    <Button variant="outline" size="lg" className="mx-auto">
                        View More on GitHub
                    </Button>
                </Link>
            </div>
        </section>
    );
}

import Link from "next/link";
