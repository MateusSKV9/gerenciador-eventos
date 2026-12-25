import { useSearchParams } from "react-router";
import { useEffect, useRef } from "react";
import { Icon, ItemMenu } from "@/shared";
import { getContrastTextColor } from "@/utils/color";
import { useEvents } from "@/features/events";
import { useToast } from "@/hooks";
import { useCategories } from "@/features/categories";
import styles from "./CategoryCard.module.css";

type CategoryCardProps = {
	id: string;
	name: string;
	color: string;
	eventCount: number;
	isMenuOpen: boolean;
	toggleMenu: () => void;
	closeMenu: () => void;
	showModal: () => void;
};

export function CategoryCard({
	id,
	name,
	color,
	eventCount,
	isMenuOpen,
	toggleMenu,
	closeMenu,
	showModal,
}: CategoryCardProps) {
	const { deleteCategory, restoreCategory } = useCategories();
	const { events, updateEvent } = useEvents();
	const { showToast } = useToast();
	const [, setSearchParams] = useSearchParams();
	const menuRef = useRef<HTMLUListElement | null>(null);

	const handleDelete = () => {
		closeMenu();

		const linkedEvents = events.filter((event) => event.categoryId === id);
		deleteCategory(id);

		showToast(`Categoria "${name}" removida.`, {
			actionLabel: "Desfazer",

			onAction: () => {
				restoreCategory({ id, name, color });

				linkedEvents.forEach((event) => {
					updateEvent(event.id, {
						name: event.name,
						expirationDate: event.expirationDate,
						description: event.description,
						categoryId: id,
					});
				});
			},
		});
	};

	const handleEdit = () => {
		closeMenu();
		setSearchParams({ category: id });
		showModal();
	};

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (isMenuOpen && menuRef.current && e.target instanceof Node && !menuRef.current.contains(e.target)) {
				closeMenu();
			}
		}

		document.addEventListener("click", handleClickOutside);
		return () => {
			document.removeEventListener("click", handleClickOutside);
		};
	}, [isMenuOpen, closeMenu]);

	const countLabel =
		eventCount === 0
			? "Nenhum evento vinculado"
			: eventCount === 1
			? "1 evento vinculado"
			: `${eventCount} eventos vinculados`;

	return (
		<article className={styles.card}>
			<div className={styles.wrapper}>
				<div className={styles.title_group}>
					<span className={styles.badge_preview} style={{ backgroundColor: color, color: getContrastTextColor(color) }}>
						{name}
					</span>
					<span className={styles.count}>{countLabel}</span>
				</div>

				<button
					className={`${styles.button_menu} ${isMenuOpen ? styles.active : ""}`.trim()}
					onClick={(e) => {
						e.stopPropagation();
						toggleMenu();
					}}
					type="button"
					aria-label={`Opções para ${name}`}
					aria-expanded={isMenuOpen}
					aria-haspopup="menu"
					title="Opções"
				>
					<Icon variant="more" width={18} height={18} />
				</button>
				{isMenuOpen && <ItemMenu ref={menuRef} onEdit={handleEdit} onDelete={handleDelete} />}
			</div>

			<div className={styles.color_footer}>
				<span className={styles.color_label}>Cor</span>
				<div className={styles.color_info}>
					<span className={styles.box_color} style={{ backgroundColor: color }} aria-hidden="true" />
					<code className={styles.hex_code}>{color.toUpperCase()}</code>
				</div>
			</div>
		</article>
	);
}
