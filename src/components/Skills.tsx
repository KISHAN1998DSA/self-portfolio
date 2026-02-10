"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { cn } from "@/lib/utils";

interface SkillsProps {
    data: {
        title: string;
        subtitle?: string;
        categories: {
            name: string;
            color?: string;
            items: { name: string; level: number }[];
        }[];
    };
}

const colorMap: Record<string, { text: string; bar: string }> = {
    blue: { text: "text-blue-600", bar: "bg-blue-500" },
    pink: { text: "text-pink-600", bar: "bg-pink-500" },
    green: { text: "text-emerald-600", bar: "bg-emerald-500" },
    red: { text: "text-rose-600", bar: "bg-rose-500" },
    indigo: { text: "text-indigo-600", bar: "bg-indigo-600" },
};

export default function Skills({ data }: SkillsProps) {
    return (
        <section id="skills" className="py-24 px-6 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <SectionHeader title={data.title} subtitle={data.subtitle} centered />
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    {data.categories.map((category, catIndex) => {
                        const colors = colorMap[category.color || "indigo"];

                        return (
                            <motion.div
                                key={category.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: catIndex * 0.1 }}
                                className="bg-white rounded-[2.5rem] p-10 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.04)] border border-slate-50 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.08)] transition-all duration-500"
                            >
                                <h3 className={cn("text-2xl font-black mb-10 tracking-tight", colors.text)}>
                                    {category.name}
                                </h3>

                                <div className="space-y-10">
                                    {category.items.map((skill, skillIndex) => (
                                        <div key={skill.name} className="relative">
                                            <div className="flex justify-between items-center mb-4">
                                                <span className="text-[17px] font-bold text-slate-700 tracking-tight">
                                                    {skill.name}
                                                </span>
                                                <span className="text-[14px] font-extrabold text-slate-400">
                                                    {skill.level}%
                                                </span>
                                            </div>

                                            {/* Progress Bar Container */}
                                            <div className="h-[7px] w-full bg-slate-50 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.2 + (skillIndex * 0.1) }}
                                                    className={cn("h-full rounded-full shadow-[0_0_10px_rgba(0,0,0,0.05)]", colors.bar)}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
