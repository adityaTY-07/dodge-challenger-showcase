"use client";

import { useState } from "react";
import { CarConfig } from "@/types";
import { motion, AnimatePresence } from "framer-motion";

interface AddCarFormProps {
    onAdd: (newCar: CarConfig) => void;
}

export default function AddCarForm({ onAdd }: AddCarFormProps) {
    const [isOpen, setIsOpen] = useState(false);

    // Form State
    const [model, setModel] = useState("Viper ACR");
    const [videoUrl, setVideoUrl] = useState("/video/challenger.mp4"); // Defaulting to existing as placeholder
    const [hp, setHp] = useState("645");
    const [color, setColor] = useState("#b91c1c");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Construct a new CarConfig object
        const newCar: CarConfig = {
            id: `car-${Date.now()}`,
            themeColor: color,
            assets: {
                video: {
                    path: videoUrl,
                    duration: 6, // Defaulting for simplicity, could be an input
                    startOffset: 0,
                },
            },
            content: {
                id: `content-${Date.now()}`,
                brand: "Dodge",
                model: model,
                hero: {
                    title: model,
                    badge: `${hp} HP`,
                    tagline: "Custom Addition",
                },
                stance: {
                    title: "Custom Build",
                    description: "User defined configuration.",
                    specs: ["Custom Spec 1", "Custom Spec 2", "Custom Spec 3"],
                },
                power: {
                    title: "High Performance",
                    engine: "V10 / V8",
                    torque: "Unknown",
                    hp: `${hp} HP`,
                    description: "User added performance metrics.",
                },
                performance: {
                    engineName: "Custom Engine",
                    engineDescription: "A custom addition to the garage.",
                    visualLabel: "CUSTOM",
                },
            },
            specs: [
                { label: "Horsepower", value: hp, unit: "HP" },
                { label: "0-60", value: "3.x", unit: "SEC" },
                { label: "Top Speed", value: "200+", unit: "MPH" },
            ],
        };

        onAdd(newCar);
        setIsOpen(false);
    };

    return (
        <div className="py-12 flex flex-col items-center justify-center bg-zinc-900 border-t border-white/10">
            {!isOpen ? (
                <button
                    onClick={() => setIsOpen(true)}
                    className="px-8 py-4 bg-white text-black font-russo text-xl uppercase skew-x-[-12deg] hover:bg-srt-red hover:text-white transition-colors duration-300"
                >
                    <span className="skew-x-[12deg] inline-block">+ Add Another Car</span>
                </button>
            ) : (
                <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="w-full max-w-xl bg-black p-8 border border-white/10"
                    onSubmit={handleSubmit}
                >
                    <h3 className="font-russo text-2xl text-white mb-6">Add New Vehicle</h3>

                    <div className="space-y-4 font-saira text-gray-300">
                        <div>
                            <label className="block text-xs uppercase tracking-widest mb-1">Car Model Name</label>
                            <input
                                type="text"
                                value={model}
                                onChange={(e) => setModel(e.target.value)}
                                className="w-full bg-zinc-800 border border-zinc-700 p-2 text-white focus:outline-none focus:border-srt-red"
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-widest mb-1">Video URL (Use local path or URL)</label>
                            <input
                                type="text"
                                value={videoUrl}
                                onChange={(e) => setVideoUrl(e.target.value)}
                                className="w-full bg-zinc-800 border border-zinc-700 p-2 text-white focus:outline-none focus:border-srt-red"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-1">Horsepower</label>
                                <input
                                    type="text"
                                    value={hp}
                                    onChange={(e) => setHp(e.target.value)}
                                    className="w-full bg-zinc-800 border border-zinc-700 p-2 text-white focus:outline-none focus:border-srt-red"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-1">Theme Color (Hex)</label>
                                <input
                                    type="color"
                                    value={color}
                                    onChange={(e) => setColor(e.target.value)}
                                    className="w-full h-10 bg-zinc-800 border border-zinc-700 cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                        <button
                            type="submit"
                            className="flex-1 px-6 py-3 bg-srt-red text-white font-russo uppercase hover:bg-red-700 transition-colors"
                        >
                            Add to Showroom
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="px-6 py-3 bg-zinc-800 text-gray-400 font-russo uppercase hover:bg-zinc-700 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </motion.form>
            )}
        </div>
    );
}
