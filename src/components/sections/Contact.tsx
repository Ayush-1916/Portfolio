"use client";

import { useState } from "react";
import { SectionTitle } from "@/components/layout/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Mail, Send, MapPin, Linkedin, Github, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setIsSuccess(false);
        setErrorMessage("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to send message.");
            }

            setIsSuccess(true);
            setFormData({ name: "", email: "", subject: "", message: "" });
        } catch (error: any) {
            setErrorMessage(error.message || "An unexpected error occurred.");
            console.error("Submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-20 px-6 md:px-24 max-w-7xl mx-auto">
            <SectionTitle title="Get In Touch" number="5" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h3 className="text-2xl font-bold text-slate-100 mb-6">Let's Build Something Intelligent</h3>
                    <p className="text-slate-400 mb-8 leading-relaxed text-lg">
                        I'm currently open to new opportunities in AI/ML engineering.
                        Whether you have a question, a project idea, or just want to discuss the latest in deep learning,
                        feel free to reach out.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-slate-300 group">
                            <div className="w-12 h-12 bg-navy-light rounded-full flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400/10 transition-colors">
                                <Mail size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500 font-mono">Email</p>
                                <a href="mailto:wrk.withayush@gmail.com" className="hover:text-cyan-400 transition-colors">wrk.withayush@gmail.com</a>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-slate-300 group">
                            <div className="w-12 h-12 bg-navy-light rounded-full flex items-center justify-center text-purple-400 group-hover:bg-purple-500/10 transition-colors">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500 font-mono">Location</p>
                                <p>Available for Remote / Relocation</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex gap-4">
                        <Link href="https://www.linkedin.com/in/ayushkoge/" target="_blank">
                            <Button variant="outline" icon={<Linkedin size={18} />}>LinkedIn</Button>
                        </Link>
                        <Link href="https://github.com/Ayush-1916" target="_blank">
                            <Button variant="outline" icon={<Github size={18} />}>GitHub</Button>
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <GlassCard className="p-8">
                        <form className="space-y-4" onSubmit={handleSubmit}>
                            {errorMessage && (
                                <div className="p-3 mb-4 rounded bg-red-500/10 border border-red-500/50 flex items-center gap-3 text-red-400">
                                    <AlertCircle size={18} className="shrink-0" />
                                    <p className="text-sm font-medium">{errorMessage}</p>
                                </div>
                            )}

                            {isSuccess && (
                                <div className="p-3 mb-4 rounded bg-green-500/10 border border-green-500/50 flex items-center gap-3 text-green-400">
                                    <CheckCircle2 size={18} className="shrink-0" />
                                    <p className="text-sm font-medium">Message sent successfully! I'll get back to you soon.</p>
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-mono text-cyan-400">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-navy border border-slate-700 rounded p-3 text-slate-300 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all disabled:opacity-50"
                                        placeholder="John Doe"
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-mono text-cyan-400">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-navy border border-slate-700 rounded p-3 text-slate-300 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all disabled:opacity-50"
                                        placeholder="john@example.com"
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-mono text-cyan-400">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-navy border border-slate-700 rounded p-3 text-slate-300 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all disabled:opacity-50"
                                    placeholder="Project Inquiry"
                                    disabled={isSubmitting}
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-mono text-cyan-400">Message</label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-navy border border-slate-700 rounded p-3 text-slate-300 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all disabled:opacity-50 resize-y"
                                    placeholder="Hello, I'd like to discuss..."
                                    disabled={isSubmitting}
                                ></textarea>
                            </div>

                            <Button
                                className="w-full mt-4"
                                icon={isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                            </Button>
                        </form>
                    </GlassCard>
                </motion.div>
            </div>
        </section>
    );
}
