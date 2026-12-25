import { getContrastTextColor } from "@/utils/color";
import { useCategories } from "@/features/categories";
import styles from "./CategoryBadge.module.css";

type CategoryBadgeProps = {
	id: string;
};

export function CategoryBadge({ id }: CategoryBadgeProps) {
	const { getCategory } = useCategories();
	const category = getCategory(id);

	if (!category) return null;

	const textColor = getContrastTextColor(category.color);

	return (
		<span className={styles.category} style={{ backgroundColor: category.color, color: textColor }}>
			{category.name}
		</span>
	);
}
