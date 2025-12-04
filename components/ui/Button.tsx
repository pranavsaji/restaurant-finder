import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import styles from "./Button.module.css";

import { HTMLMotionProps } from "framer-motion";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
    children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isLoading, children, ...props }, ref) => {
        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={clsx(styles.button, styles[variant], styles[size], className)}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading ? <span className={styles.loader} /> : children}
            </motion.button>
        );
    }
);

Button.displayName = "Button";
