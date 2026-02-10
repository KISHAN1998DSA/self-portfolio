"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface ExperienceProps {
    data: {
        title: string;
        subtitle?: string;
        items: {
            company: string;
            role: string;
            duration: string;
            description: string;
            achievements?: string[];
        }[];
    };
}

export default function Experience({ data }: ExperienceProps) {
    return (
        <section id="experience" className="py-24 px-6 bg-[#fcfdff]">
            <div className="max-w-6xl mx-auto">
                <div className="mb-20">
                    <SectionHeader title={data.title} subtitle={data.subtitle} centered />
                </div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-indigo-500/5 via-purple-500/40 to-indigo-500/5 hidden md:block" />

                    <div className="space-y-12 md:space-y-20">
                        {data.items.map((item, index) => {
                            const isEven = index % 2 === 0;
                            return (
                                <div key={item.company + item.role} className="relative">
                                    {/* Timeline Dot */}
                                    <div className="absolute left-1/2 -translate-x-1/2 top-1 w-3 h-3 rounded-full bg-purple-600 border-4 border-white shadow-[0_0_0_2px_rgba(147,51,234,0.1)] z-10 hidden md:block" />

                                    <div className={`flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                                        {/* Card Content */}
                                        <div className="w-full md:w-[45%]">
                                            <motion.div
                                                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                                className="bg-white rounded-[2rem] p-8 md:p-10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-slate-50 relative overflow-hidden group hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] transition-all duration-500"
                                            >
                                                <div className="flex items-start gap-5 mb-5">
                                                    <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform duration-500">
                                                        <Briefcase className="w-7 h-7 text-white" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h3 className="text-2xl font-bold text-slate-800 tracking-tight leading-tight">
                                                            {item.role}
                                                        </h3>
                                                        <p className="text-blue-600 font-semibold mt-1.5 flex items-center justify-between">
                                                            {item.company}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2 text-slate-400 text-sm mb-6 font-medium">
                                                    <Calendar className="w-4 h-4" />
                                                    {item.duration}
                                                </div>

                                                <p className="text-slate-500 leading-relaxed mb-8 text-[15px]">
                                                    {item.description}
                                                </p>

                                                {item.achievements && item.achievements.length > 0 && (
                                                    <div className="relative pt-6 border-t border-slate-50">
                                                        <div className="flex justify-end mb-4">
                                                            <h4 className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-slate-400">
                                                                Key Achievements
                                                            </h4>
                                                        </div>
                                                        <ul className="space-y-4">
                                                            {item.achievements.map((achievement, i) => (
                                                                <li key={i} className="flex items-start gap-3 group/item">
                                                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0 group-hover/item:scale-150 transition-transform duration-300" />
                                                                    <span className="text-[14px] text-slate-600 leading-snug">
                                                                        {achievement}
                                                                    </span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                            </motion.div>
                                        </div>

                                        {/* Spacer */}
                                        <div className="hidden md:block md:w-[10%]" />
                                        <div className="hidden md:block md:w-[45%]" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
