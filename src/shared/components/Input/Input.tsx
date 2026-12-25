import styles from "./Input.module.css";

type InputProps = {
	label: string;
	error?: string;
} & React.ComponentProps<"input">;

export function Input({ label, error, ref, ...props }: InputProps) {
	return (
		<div className={styles.input_group}>
			<label className={styles.label} htmlFor={props.id}>
				{label}
			</label>
			<input
				ref={ref}
				className={`${styles.input} ${error ? styles.input_error : ""}`.trim()}
				aria-invalid={Boolean(error)}
				{...props}
			/>

			{error && (
				<span className={styles.error_text} role="alert">
					{error}
				</span>
			)}
		</div>
	);
}
