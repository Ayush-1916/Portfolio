// "use client";

// import { SectionTitle } from "@/components/layout/SectionTitle";
// import { GlassCard } from "@/components/ui/GlassCard";
// import { motion, AnimatePresence } from "framer-motion";
// import { useState } from "react";
// import { ChevronDown, ChevronUp, FileText, Microscope } from "lucide-react";

// const researchItems = [
//     {
//         title: "Anomaly Detection in High-Dimensional Data",
//         summary: "Exploring novel approaches to detect outliers in large-scale sensor networks using unsupervised learning.",
//         details: "Implemented a hybrid model combining Autoencoders and Isolation Forests. Benchmarked against traditional methods on standard datasets, achieving a 12% improvement in F1-score for rare event detection. The study focused on mitigating the curse of dimensionality and adapting to concept drift in real-time streams.",
//         impact: "Published in internal technical report; potential application in predictive maintenance.",
//         tags: ["Unsupervised Learning", "Autoencoders", "Sensor Data"]
//     },
//     {
//         title: "Optimizing CNN Architectures for Edge Devices",
//         summary: "Investigating techniques to reduce model size and latency without significant accuracy loss for mobile deployment.",
//         details: "Conducted experiments with pruning, quantization, and knowledge distillation on MobileNetV3 and EfficientNet-Lite. Achieved a 4x reduction in model size with <2% drop in accuracy, enabling real-time inference on Raspberry Pi 4.",
//         impact: "Enabled deployment of Fight Detection model on edge hardware.",
//         tags: ["Model Compression", "Quantization", "Edge AI"]
//     }
// ];

// export function Research() {
//     const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

//     return (
//         <section id="research" className="py-20 px-6 md:px-24 max-w-4xl mx-auto">
//             <SectionTitle title="Research & Case Studies" number="5" />

//             <div className="space-y-6">
//                 {researchItems.map((item, index) => (
//                     <GlassCard key={index} className="overflow-hidden p-0">
//                         <button
//                             onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
//                             className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
//                         >
//                             <div className="flex items-start gap-4">
//                                 <Microscope className="text-purple-400 mt-1 shrink-0" size={24} />
//                                 <div>
//                                     <h3 className="text-xl font-bold text-slate-100">{item.title}</h3>
//                                     <p className="text-slate-400 text-sm mt-1">{item.summary}</p>
//                                 </div>
//                             </div>
//                             <div className="text-cyan-400 ml-4">
//                                 {expandedIndex === index ? <ChevronUp /> : <ChevronDown />}
//                             </div>
//                         </button>

//                         <AnimatePresence>
//                             {expandedIndex === index && (
//                                 <motion.div
//                                     initial={{ height: 0, opacity: 0 }}
//                                     animate={{ height: "auto", opacity: 1 }}
//                                     exit={{ height: 0, opacity: 0 }}
//                                     transition={{ duration: 0.3 }}
//                                     className="bg-navy-light/50 border-t border-slate-700/50"
//                                 >
//                                     <div className="p-6 space-y-4">
//                                         <div>
//                                             <h4 className="text-cyan-400 font-mono text-sm mb-2 flex items-center gap-2">
//                                                 Details
//                                             </h4>
//                                             <p className="text-slate-300 text-sm leading-relaxed">
//                                                 {item.details}
//                                             </p>
//                                         </div>

//                                         <div>
//                                             <h4 className="text-purple-400 font-mono text-sm mb-2 flex items-center gap-2">
//                                                 Impact
//                                             </h4>
//                                             <p className="text-slate-300 text-sm italic border-l-2 border-purple-400 pl-3">
//                                                 {item.impact}
//                                             </p>
//                                         </div>

//                                         <div className="flex flex-wrap gap-2 pt-2">
//                                             {item.tags.map(tag => (
//                                                 <span key={tag} className="text-xs bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">
//                                                     #{tag}
//                                                 </span>
//                                             ))}
//                                         </div>
//                                     </div>
//                                 </motion.div>
//                             )}
//                         </AnimatePresence>
//                     </GlassCard>
//                 ))}
//             </div>
//         </section>
//     );
// }
