import { motion } from "framer-motion";
import Section from "../layout/Section";
import { Instagram, Twitter } from "lucide-react";

const trainers = [
    {
        name: "Alex 'The Tank' Rivera",
        role: "Strength Coach",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
        bio: "Former powerlifting champion with 10+ years of experience building elite athletes.",
    },
    {
        name: "Sarah Jenkins",
        role: "HIIT Specialist",
        image: "https://images.unsplash.com/photo-1611672585731-fa1060a76185?q=80&w=1471&auto=format&fit=crop",
        bio: "Certified endurance coach focused on metabolic conditioning and fat loss.",
    },
    {
        name: "Marcus Johnson",
        role: "Functional Trainier",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470&auto=format&fit=crop",
        bio: "Specializes in mobility, injury prevention, and functional movement patterns.",
    },
];

export default function Trainers() {
    return (
        <Section id="trainers" className="bg-[#111]">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl text-white mb-6">
                    Meet The <span className="text-primary">Elite</span>
                </h2>
                <p className="text-neutral-400 text-lg">
                    Train with the best to become your best.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {trainers.map((trainer, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="group relative overflow-hidden rounded-2xl"
                    >
                        <div className="aspect-[3/4] overflow-hidden">
                            <img
                                src={trainer.image}
                                alt={trainer.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-6">
                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                                <p className="text-primary font-medium tracking-wide mb-3">{trainer.role}</p>
                                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                    {trainer.bio}
                                </p>

                                <div className="flex gap-4 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                    <button className="text-white hover:text-primary transition-colors"><Instagram size={20} /></button>
                                    <button className="text-white hover:text-primary transition-colors"><Twitter size={20} /></button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
