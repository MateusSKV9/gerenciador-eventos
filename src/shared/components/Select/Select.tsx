import styles from "./Select.module.css";

type OptionType = {
	id: string;
	name: string;
};

type SelectProps = {
	label: string;
	options: OptionType[];
	placeholder?: string;
	error?: string;
} & React.ComponentProps<"select">;

export function Select({ label, options, placeholder = "Sem categoria", error, ref, ...props }: SelectProps) {
	return (
		<div className={styles.select_group}>
			<label className={styles.label} htmlFor={props.id}>
				{label}
			</label>

			<select
				ref={ref}
				className={`${styles.select} ${error ? styles.select_error : ""}`.trim()}
				aria-invalid={Boolean(error)}
				{...props}
			>
				<option value="">{placeholder}</option>
				{options.map((option) => (
					<option key={option.id} value={option.id}>
						{option.name}
					</option>
				))}
			</select>

			{error && (
				<span className={styles.error_text} role="alert">
					{error}
				</span>
			)}
		</div>
	);
}
