import React from "react";
import clsx from "clsx";
import styles from "./Input.module.css";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, icon, ...props }, ref) => {
        return (
            <div className={styles.wrapper}>
                {icon && <span className={styles.icon}>{icon}</span>}
                <input
                    ref={ref}
                    className={clsx(styles.input, icon && styles.hasIcon, className)}
                    {...props}
                />
            </div>
        );
    }
);

Input.displayName = "Input";
