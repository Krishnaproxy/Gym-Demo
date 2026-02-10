import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Button from "./ui/Button";

export default function MobileStickyCTA() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past the hero section (roughly 500px)
            const scrolled = window.scrollY > 500;
            setIsVisible(scrolled);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    exit={{ y: 100 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent z-50 md:hidden pb-safe"
                >
                    <Button size="lg" className="w-full shadow-xl shadow-primary/20">
                        Join Now
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
