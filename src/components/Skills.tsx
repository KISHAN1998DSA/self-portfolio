"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";

interface SkillsProps {
    data: {
        title: string;
        categories: {
            name: string;
            items: string[];
        }[];
    };
}

export default function Skills({ data }: SkillsProps) {
    return (
        <section id="skills" className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <SectionHeader title={data.title} />
                <div className="grid md:grid-cols-3 gap-8">
                    {data.categories.map((category, catIndex) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                            className="p-8 rounded-3xl border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 bg-white"
                        >
                            <h3 className="text-xl font-bold mb-6 text-gray-900">{category.name}</h3>
                            <div className="flex flex-wrap gap-3">
                                {category.items.map((skill, skillIndex) => (
                                    <motion.span
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: (catIndex * 0.1) + (skillIndex * 0.05) }}
                                        className="px-4 py-2 bg-gray-50 text-gray-700 rounded-full text-sm font-medium hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
