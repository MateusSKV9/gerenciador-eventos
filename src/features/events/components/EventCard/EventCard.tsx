import type { ChangeEvent, RefObject } from "react";
import { CategoryBadge } from "@/features/categories";
import { Icon, ItemMenu } from "@/shared";
import basedStyles from "../EventBase/EventBase.module.css";
import styles from "./EventCard.module.css";

export type EventViewProps = {
	id: string;
	name: string;
	categoryId?: string;
	description?: string;
	daysRemaining: number;
	remainingPercentage: number;
	isMenuOpen: boolean;
	toggleMenu: () => void;
	ref?: RefObject<HTMLUListElement | null>;
	handleChange: (e: ChangeEvent<HTMLSelectElement>) => void;
	handleEdit: () => void;
	handleDelete: () => void;
	viewType: string;
	durationText: string;
	formattedDate: string;
};

export function EventCard({
	id,
	name,
	categoryId,
	description,
	daysRemaining,
	remainingPercentage,
	isMenuOpen,
	toggleMenu,
	ref,
	handleChange,
	handleEdit,
	handleDelete,
	viewType,
	durationText,
	formattedDate,
}: EventViewProps) {
	const isExpired = daysRemaining < 0;
	const isToday = daysRemaining === 0;

	const getProgressColorClass = () => {
		if (remainingPercentage < 30) return basedStyles.red;
		if (remainingPercentage < 60) return basedStyles.yellow;
		return basedStyles.green;
	};

	const durationColorClass = isExpired ? basedStyles.duration_expired : isToday ? basedStyles.duration_today : "";

	return (
		<article className={`${basedStyles.event} ${styles.event} ${isExpired ? basedStyles.event_expired : ""}`.trim()}>
			<header className={basedStyles.header}>
				<div className={basedStyles.header_meta}>
					<h2 className={basedStyles.name}>{name}</h2>
					{(categoryId || isExpired || isToday) && (
						<div className={basedStyles.badges_row}>
							{categoryId && <CategoryBadge id={categoryId} />}
							{isExpired && (
								<span className={`${basedStyles.status_pill} ${basedStyles.status_expired}`}>Expirado</span>
							)}
							{isToday && <span className={`${basedStyles.status_pill} ${basedStyles.status_today}`}>Vence hoje</span>}
						</div>
					)}
				</div>

				<button
					className={`${basedStyles.button_menu} ${isMenuOpen ? basedStyles.active : ""}`.trim()}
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

				{isMenuOpen && <ItemMenu eventExpired={isExpired} ref={ref} onEdit={handleEdit} onDelete={handleDelete} />}
			</header>

			{description && <p className={basedStyles.description}>{description}</p>}

			<div className={`${basedStyles.body} ${styles.body}`}>
				<div className={basedStyles.wrapper}>
					<div className={basedStyles.wrapper_col}>
						<span className={basedStyles.date}>{formattedDate}</span>
						<span className={`${basedStyles.duration} ${durationColorClass}`.trim()}>{durationText}</span>
					</div>

					<div className={basedStyles.container_select}>
						<select
							onChange={handleChange}
							value={viewType}
							className={basedStyles.durationType}
							name="durationType"
							id={`durationType_${id}`}
							aria-label={`Unidade de tempo para ${name}`}
							title="Unidade de duração"
						>
							<option value="days">Dias</option>
							<option value="week">Sem.</option>
							<option value="month">Meses</option>
						</select>

						<Icon variant="chevronDown" width={14} height={14} className={basedStyles.select_icon} />
					</div>
				</div>

				{!isExpired && (
					<div
						className={basedStyles.progress_track}
						role="progressbar"
						aria-label="Tempo restante"
						aria-valuenow={Math.round(remainingPercentage)}
						aria-valuemin={0}
						aria-valuemax={100}
					>
						<div
							className={`${basedStyles.progress_fill} ${getProgressColorClass()}`}
							style={{ width: `${remainingPercentage}%` }}
						/>
					</div>
				)}
			</div>
		</article>
	);
}
