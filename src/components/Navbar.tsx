"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface NavbarProps {
    name: string;
}

export default function Navbar({ name }: NavbarProps) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-5 md:px-12",
                scrolled
                    ? "bg-[#0a0a0b]/90 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl"
                    : "bg-gradient-to-b from-black/50 to-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link href="/" className="group flex items-center gap-1">
                    <span className="text-xl md:text-2xl font-black tracking-tighter uppercase text-white">
                        {name}
                    </span>
                    <span className="text-blue-500 text-2xl font-black">.</span>
                </Link>

                <div className="hidden md:flex items-center space-x-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70 hover:text-white transition-all transform hover:scale-105"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Button (Optional, can add later if needed) */}
            </div>
        </motion.nav>
    );
}
