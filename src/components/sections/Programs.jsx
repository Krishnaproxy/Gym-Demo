import { motion } from "framer-motion";
import Section from "../layout/Section";
import { Dumbbell, Users, Timer, Trophy } from "lucide-react";

const programs = [
    {
        title: "Strength Training",
        description: "Build raw power and muscle mass with our expert-led lifting programs.",
        icon: Dumbbell,
        color: "bg-red-500",
    },
    {
        title: "HIIT Cardio",
        description: "Burn fat and boost endurance with high-intensity interval sessions.",
        icon: Timer,
        color: "bg-orange-500",
    },
    {
        title: "Group Fitness",
        description: "Join a supportive community and push your limits together.",
        icon: Users,
        color: "bg-yellow-500",
    },
    {
        title: "Pro Coaching",
        description: "One-on-one guidance to perfect your form and reach your goals.",
        icon: Trophy,
        color: "bg-rose-500",
    },
];

export default function Programs() {
    return (
        <Section id="programs">
            <div className="text-center mb-16 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl text-white mb-6">
                    Our <span className="text-primary">Programs</span>
                </h2>
                <p className="text-neutral-400 text-lg">
                    Whether you're a beginner or a pro, we have a program designed to push your limits.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {programs.map((program, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="group relative bg-[#1a1a1a] p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-colors"
                    >
                        <div className={`w-14 h-14 rounded-xl ${program.color} bg-opacity-20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                            <program.icon className={`w-7 h-7 text-${program.color.split('-')[1]}-500`} />
                        </div>

                        <h3 className="text-xl text-white mb-3 group-hover:text-primary transition-colors">
                            {program.title}
                        </h3>

                        <p className="text-neutral-400 text-sm leading-relaxed">
                            {program.description}
                        </p>

                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
