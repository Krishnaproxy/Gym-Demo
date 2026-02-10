import { Dumbbell, Instagram, Twitter, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#0a0a0a] border-t border-white/5 py-12">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">

                    <div className="flex flex-col items-center md:items-start gap-4">
                        <a href="#" className="flex items-center gap-2">
                            <Dumbbell className="w-6 h-6 text-primary" />
                            <span className="text-xl font-bold font-display tracking-tighter text-white">
                                POWER<span className="text-primary">GYM</span>
                            </span>
                        </a>
                        <p className="text-white/40 text-sm">
                            © {new Date().getFullYear()} PowerGym. All rights reserved.
                        </p>
                    </div>

                    <div className="flex gap-6">
                        {[Instagram, Twitter, Facebook].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                className="text-white/40 hover:text-primary transition-colors"
                                aria-label="Social Link"
                            >
                                <Icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>

                </div>
            </div>
        </footer>
    );
}
