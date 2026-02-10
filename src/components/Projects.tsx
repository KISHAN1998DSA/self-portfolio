"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Github, ExternalLink } from "lucide-react";

interface ProjectsProps {
    data: {
        title: string;
        items: {
            title: string;
            description: string;
            technologies: string[];
            link: string;
            github?: string;
            image: string;
        }[];
    };
    linkText: string;
}

export default function Projects({ data, linkText }: ProjectsProps) {
    return (
        <section id="projects" className="py-24 px-6 bg-slate-50/50">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <SectionHeader title={data.title} centered />
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {data.items.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 h-full flex flex-col">
                                <div className="aspect-[4/3] overflow-hidden relative">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>
                                <div className="p-8 flex-1 flex flex-col">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((tech) => (
                                            <span key={tech} className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50/50 px-2.5 py-1.5 rounded-lg">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 text-slate-800 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{project.title}</h3>
                                    <p className="text-slate-500 text-[15px] leading-relaxed mb-8">
                                        {project.description}
                                    </p>
                                    <div className="mt-auto flex items-center justify-between">
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-all duration-300"
                                        >
                                            {linkText}
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-600 hover:text-white transition-all duration-300"
                                        >

                                            <div className="flex items-center gap-1.5">
                                                <Github className="w-5 h-5" />
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
