import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, Input, SubmitButton } from "@/shared";
import {
	CategoryDataSchema,
	type CategoryData,
	type CategoryType,
} from "@/features/categories/schemas/category-schema";
import { getContrastTextColor, PRESET_CATEGORY_COLORS } from "@/utils/color";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { useToast } from "@/hooks";
import styles from "./CategoryForm.module.css";

type CategoryFormProps = {
	closeModal: () => void;
	categoryData?: CategoryType;
	textSubmitButton: string;
};

export function CategoryForm({ closeModal, categoryData, textSubmitButton }: CategoryFormProps) {
	const { createCategory, updateCategory } = useCategories();
	const { showToast } = useToast();

	const {
		register,
		control,
		setValue,
		formState: { errors },
		handleSubmit,
	} = useForm<CategoryData>({
		resolver: zodResolver(CategoryDataSchema),
		defaultValues: categoryData || { name: "", color: PRESET_CATEGORY_COLORS[6] },
	});

	const watchedName = useWatch({ control, name: "name" }) || "";
	const watchedColor = useWatch({ control, name: "color" }) || PRESET_CATEGORY_COLORS[6];

	const handleOnSubmit = (data: CategoryData) => {
		if (categoryData?.id) {
			updateCategory(categoryData.id, { ...data });
			showToast(`Categoria "${data.name}" atualizada.`);
		} else {
			createCategory({ id: crypto.randomUUID(), ...data });
			showToast(`Categoria "${data.name}" criada.`);
		}

		closeModal();
	};

	return (
		<Form onSubmit={handleSubmit(handleOnSubmit)}>
			<div className={styles.preview_box}>
				<span className={styles.preview_label}>Pré-visualização</span>
				<span
					className={styles.preview_badge}
					style={{
						backgroundColor: watchedColor,
						color: getContrastTextColor(watchedColor),
					}}
				>
					{watchedName.trim() || "Nome da categoria"}
				</span>
			</div>

			<Input
				id="name"
				label="Nome da categoria"
				placeholder="Digite o nome da categoria"
				type="text"
				error={errors.name?.message}
				{...register("name")}
			/>

			<div className={styles.palette_group}>
				<span className={styles.palette_label}>Cores sugeridas</span>
				<div className={styles.swatches} role="group" aria-label="Paleta de cores sugeridas">
					{PRESET_CATEGORY_COLORS.map((preset) => (
						<button
							key={preset}
							type="button"
							className={`${styles.swatch} ${watchedColor.toLowerCase() === preset ? styles.swatch_active : ""}`.trim()}
							style={{ backgroundColor: preset }}
							aria-label={`Selecionar cor ${preset}`}
							onClick={() => setValue("color", preset, { shouldValidate: true })}
						/>
					))}
				</div>
			</div>

			<Input id="color" label="Cor personalizada" type="color" error={errors.color?.message} {...register("color")} />
			<SubmitButton text={textSubmitButton} />
		</Form>
	);
}
