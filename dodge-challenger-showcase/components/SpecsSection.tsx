"use client";

import { motion } from "framer-motion";
import { CarSpecs } from "@/types";

interface SpecsSectionProps {
    specs: CarSpecs[];
    themeColor: string;
}

export default function SpecsSection({ specs, themeColor }: SpecsSectionProps) {
    return (
        <section className="relative bg-zinc-950 py-24 md:py-32">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 border-l-4 pl-6"
                    style={{ borderColor: themeColor }}
                >
                    <h2 className="font-russo text-4xl md:text-6xl uppercase text-white">
                        Performance DNA
                    </h2>
                    <p className="mt-2 font-saira text-gray-400 max-w-xl text-lg">
                        Engineered for speed, designed for dominance.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-800 border border-zinc-800">
                    {specs.map((spec, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-dodge-black p-12 flex flex-col items-center justify-center text-center group hover:bg-zinc-900 transition-colors duration-500"
                        >
                            <span className="font-saira text-sm text-gray-500 uppercase tracking-widest mb-2 group-hover:text-white transition-colors"
                                style={{ color: "gray" }} // Hover color handling via CSS is tricky with dynamic colors, sticking to white/gray
                            >
                                {spec.label}
                            </span>
                            <div className="font-russo text-6xl md:text-7xl text-white leading-none">
                                {spec.value}
                                <span className="text-xl md:text-2xl text-zinc-600 ml-2">
                                    {spec.unit}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
