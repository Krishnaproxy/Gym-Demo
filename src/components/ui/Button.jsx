import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/20",
    outline: "border-2 border-white/20 text-white hover:bg-white/10 hover:border-white",
    ghost: "bg-transparent text-white/80 hover:text-white hover:bg-white/5",
};

const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
};

export default function Button({
    children,
    variant = "primary",
    size = "md",
    className,
    onClick,
    ...props
}) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "relative rounded-md font-bold uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#0f0f0f]",
                variants[variant],
                sizes[size],
                className
            )}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
}
