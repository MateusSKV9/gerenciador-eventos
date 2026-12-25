import { useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CategoryData, CategoryType } from "@/features/categories/schemas/category-schema";
import { CategoryContext } from "@/features/categories/hooks/useCategories";
import { EventContext } from "@/features/events/hooks/useEvents";

const initialCategories: CategoryType[] = [
	{ id: "1", name: "Importante", color: "#ef4444" },
	{ id: "2", name: "Trabalho", color: "#3b82f6" },
	{ id: "3", name: "Aniversário", color: "#ec4899" },
];

function loadStoredCategories(): CategoryType[] {
	try {
		const stored = localStorage.getItem("categories");
		if (!stored) return initialCategories;
		const parsed = JSON.parse(stored);
		return Array.isArray(parsed) ? parsed : initialCategories;
	} catch {
		return initialCategories;
	}
}

type CategoryProviderProps = {
	children: ReactNode;
};

export function CategoryProvider({ children }: CategoryProviderProps) {
	const [categories, setCategories] = useState<CategoryType[]>(loadStoredCategories);
	const eventContext = useContext(EventContext);

	const getCategory = useCallback((id: string) => categories.find((category) => category.id === id), [categories]);

	const createCategory = useCallback((category: CategoryType) => {
		setCategories((prev) => [...prev, category]);
	}, []);

	const updateCategory = useCallback((id: string, updatedCategory: CategoryData) => {
		setCategories((prev) =>
			prev.map((category) => (category.id === id ? { ...category, ...updatedCategory } : category))
		);
	}, []);

	const deleteCategory = useCallback(
		(id: string) => {
			setCategories((prev) => prev.filter((category) => category.id !== id));
			eventContext?.clearCategoryFromEvents(id);
		},
		[eventContext]
	);

	const restoreCategory = useCallback((category: CategoryType) => {
		setCategories((prev) => (prev.some((item) => item.id === category.id) ? prev : [...prev, category]));
	}, []);

	const replaceCategories = useCallback((nextCategories: CategoryType[]) => {
		setCategories(nextCategories);
	}, []);

	useEffect(() => {
		localStorage.setItem("categories", JSON.stringify(categories));
	}, [categories]);

	const value = useMemo(
		() => ({
			categories,
			createCategory,
			updateCategory,
			deleteCategory,
			getCategory,
			restoreCategory,
			replaceCategories,
		}),
		[categories, createCategory, updateCategory, deleteCategory, getCategory, restoreCategory, replaceCategories]
	);

	return <CategoryContext.Provider value={value}>{children}</CategoryContext.Provider>;
}
