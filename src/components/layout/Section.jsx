import { cn } from "../../lib/utils";

export default function Section({
    id,
    className,
    children,
    containerClassName
}) {
    return (
        <section
            id={id}
            className={cn("py-16 md:py-24 relative overflow-hidden", className)}
        >
            <div className={cn("container mx-auto px-4 md:px-8", containerClassName)}>
                {children}
            </div>
        </section>
    );
}
