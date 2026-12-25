import styles from "./Button.module.css";

type ButtonVariant = "default" | "primary" | "secondary" | "danger";

type ButtonProps = {
	variant?: ButtonVariant;
} & React.ComponentProps<"button">;

export function Button({ children, variant = "default", className = "", ...props }: ButtonProps) {
	const variantClass = variant !== "default" ? styles[variant] : "";

	return (
		<button className={`${styles.button} ${variantClass} ${className}`.trim()} type="button" {...props}>
			{children}
		</button>
	);
}
