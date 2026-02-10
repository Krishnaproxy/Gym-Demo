import { motion } from "framer-motion";
import Button from "../ui/Button";

export default function Hero() {
    return (
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
            {/* Background Gradient / Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0f0f0f] via-[#1a0a0a] to-[#2a0a0a] z-0" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.15),transparent_70%)] z-0" />

            {/* Grid Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-10 z-0"
                style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
            />

            <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center gap-6"
                >
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary uppercase text-sm font-bold tracking-widest"
                    >
                        Level Up Your Life
                    </motion.span>

                    <h1 className="text-5xl md:text-7xl lg:text-9xl font-black italic tracking-tighter text-white leading-[0.9]">
                        UNLEASH <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">
                            YOUR POWER
                        </span>
                    </h1>

                    <p className="max-w-xl text-neutral-400 text-lg md:text-xl font-medium leading-relaxed">
                        Join the elite community dedicated to strength, endurance, and transformation.
                        Your journey to greatness starts here.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-8">
                        <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-primary/20">
                            Start Free Trial
                        </Button>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto">
                            View Programs
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/30"
            >
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"
                />
            </motion.div>
        </section>
    );
}
