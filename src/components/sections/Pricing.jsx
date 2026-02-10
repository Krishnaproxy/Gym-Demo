import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "../ui/Button";
import Section from "../layout/Section";

const plans = [
    {
        name: "Basic",
        price: 29,
        features: ["Access to gym floor", "Locker room access", "Free WiFi", "1 Guest pass/month"],
        highlight: false,
    },
    {
        name: "Pro",
        price: 59,
        features: ["All Basic features", "Group classes included", "Sauna & Steam room", "5 Guest passes/month", "Free smoothy/month"],
        highlight: true,
    },
    {
        name: "Elite",
        price: 99,
        features: ["All Pro features", "2 Personal training sessions", "Nutrition plan", "Priority class booking", "Unlimited guest passes"],
        highlight: false,
    },
];

export default function Pricing() {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <Section id="pricing">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl text-white mb-6">
                    Simple <span className="text-primary">Pricing</span>
                </h2>

                <div className="flex items-center justify-center gap-4 mt-8">
                    <span className={`text-lg transition-colors ${!isYearly ? "text-white font-bold" : "text-gray-400"}`}>Monthly</span>
                    <button
                        onClick={() => setIsYearly(!isYearly)}
                        className="w-14 h-7 bg-white/10 rounded-full relative p-1 transition-colors hover:bg-white/20"
                    >
                        <motion.div
                            animate={{ x: isYearly ? 28 : 0 }}
                            className="w-5 h-5 bg-primary rounded-full shadow-md"
                        />
                    </button>
                    <span className={`text-lg transition-colors ${isYearly ? "text-white font-bold" : "text-gray-400"}`}>
                        Yearly <span className="text-primary text-xs ml-1 font-bold">SAVE 20%</span>
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {plans.map((plan, index) => {
                    const price = isYearly ? Math.floor(plan.price * 12 * 0.8) : plan.price;

                    return (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative p-8 rounded-3xl border flex flex-col ${plan.highlight
                                    ? "bg-white/5 border-primary shadow-2xl shadow-primary/10 scale-105 z-10"
                                    : "bg-[#111] border-white/10 text-gray-400 hover:border-white/30 transition-colors"
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                                    Most Popular
                                </div>
                            )}

                            <h3 className={`text-xl font-bold uppercase tracking-wider mb-4 ${plan.highlight ? "text-white" : "text-gray-300"}`}>
                                {plan.name}
                            </h3>

                            <div className="flex items-baseline gap-1 mb-8">
                                <span className="text-4xl font-bold text-white">${price}</span>
                                <span className="text-sm font-medium text-gray-500">/{isYearly ? "year" : "month"}</span>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm">
                                        <Check className={`w-5 h-5 shrink-0 ${plan.highlight ? "text-primary" : "text-gray-600"}`} />
                                        <span className={plan.highlight ? "text-gray-200" : "text-gray-400"}>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                variant={plan.highlight ? "primary" : "outline"}
                                className="w-full"
                            >
                                Choose {plan.name}
                            </Button>
                        </motion.div>
                    );
                })}
            </div>
        </Section>
    );
}
