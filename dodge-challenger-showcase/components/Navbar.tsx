"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-colors duration-300 ${isScrolled ? "bg-dodge-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
        >
            <div className="flex items-center gap-2">
                <span className="font-russo text-2xl tracking-widest text-white italic">
                    SRT
                </span>
                <div className="h-4 w-[1px] bg-red-600 rotate-12 mx-2" />
                <span className="font-saira text-sm tracking-widest text-gray-400 uppercase">
                    Hellcat
                </span>
            </div>

            <button className="group relative overflow-hidden bg-srt-red px-6 py-2 font-saira font-bold uppercase tracking-wider text-white transition-transform hover:scale-105 active:scale-95 skew-x-[-12deg]">
                <span className="relative z-10 inline-block skew-x-[12deg]">Build & Price</span>
                <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform group-hover:translate-x-0" />
            </button>
        </motion.nav>
    );
}
