import { useMemo, useState } from "react";
import { CategoryCard, CreateCategoryModal, useCategories } from "@/features/categories";
import { Button, Icon, SectionHeader } from "@/shared";
import { useEvents } from "@/features/events";
import { useModal } from "@/hooks";
import styles from "./Categories.module.css";

export default function Categories() {
	const { categories } = useCategories();
	const { events } = useEvents();
	const { isCreateModalOpen, showModal, closeModal } = useModal();
	const [openMenuId, setOpenMenuId] = useState<string | null>(null);

	const eventCountByCategory = useMemo(() => {
		const counts: Record<string, number> = {};
		for (const event of events) {
			if (event.categoryId) {
				counts[event.categoryId] = (counts[event.categoryId] || 0) + 1;
			}
		}
		return counts;
	}, [events]);

	return (
		<section>
			<SectionHeader title="Categorias">
				<Button variant="primary" onClick={showModal}>
					<Icon variant="plus" width={16} height={16} />
					<span>Nova categoria</span>
				</Button>
			</SectionHeader>

			{categories.length > 0 ? (
				<div className={styles.container_categories}>
					{categories.map((category) => (
						<CategoryCard
							key={category.id}
							id={category.id}
							color={category.color}
							name={category.name}
							eventCount={eventCountByCategory[category.id] || 0}
							isMenuOpen={openMenuId === category.id}
							toggleMenu={() => setOpenMenuId((prev) => (prev === category.id ? null : category.id))}
							closeMenu={() => setOpenMenuId(null)}
							showModal={showModal}
						/>
					))}
				</div>
			) : (
				<div className={styles.empty_state}>
					<h2 className={styles.empty_title}>Nenhuma categoria cadastrada</h2>
					<p className={styles.empty_text}>Crie categorias coloridas para organizar e filtrar seus eventos.</p>
					<Button variant="primary" onClick={showModal}>
						<Icon variant="plus" width={16} height={16} />
						<span>Criar primeira categoria</span>
					</Button>
				</div>
			)}

			{isCreateModalOpen && <CreateCategoryModal closeModal={closeModal} />}
		</section>
	);
}
