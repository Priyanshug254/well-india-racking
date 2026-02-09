"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp, fadeIn, slideInLeft, slideInRight, scaleUp } from "@/lib/animations";

interface AnimatedSectionProps extends HTMLMotionProps<"div"> {
    animation?: "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale-up";
    delay?: number;
    viewportOnce?: boolean;
}

export function AnimatedSection({
    children,
    className,
    animation = "fade-up",
    delay = 0,
    viewportOnce = true,
    ...props
}: AnimatedSectionProps) {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: viewportOnce, margin: "-100px" });

    const getVariant = () => {
        switch (animation) {
            case "fade-in": return fadeIn;
            case "slide-left": return slideInLeft;
            case "slide-right": return slideInRight;
            case "scale-up": return scaleUp;
            default: return fadeUp;
        }
    };

    const currentVariant = getVariant();

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
                hidden: currentVariant.hidden,
                visible: {
                    ...(currentVariant.visible as any),
                    transition: {
                        ...(currentVariant.visible as any)?.transition,
                        delay
                    }
                }
            }}
            className={cn(className)}
            {...props}
        >
            {children}
        </motion.div>
    );
}
