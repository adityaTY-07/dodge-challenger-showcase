export default function Footer() {
    return (
        <footer className="bg-black py-16 px-6 border-t border-white/10">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <h4 className="font-russo text-2xl text-white uppercase italic tracking-wider">
                        Dodge <span className="text-srt-red">SRT</span>
                    </h4>
                    <p className="font-saira text-gray-500 text-sm mt-2">
                        Domestic. Not Domesticated.
                    </p>
                </div>

                <nav className="flex gap-8">
                    {["Vehicles", "Technology", "Racing", "Shop"].map((item) => (
                        <a
                            key={item}
                            href="#"
                            className="font-saira text-sm text-gray-400 hover:text-white uppercase tracking-wider transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </nav>
            </div>

            <div className="container mx-auto mt-12 pt-8 border-t border-white/5 text-center">
                <p className="font-saira text-xs text-zinc-700">
                    © 2026 FCA US LLC. All Rights Reserved. Chrysler, Dodge, Jeep, Ram, Mopar and SRT are registered trademarks of FCA US LLC.
                </p>
            </div>
        </footer>
    );
}
