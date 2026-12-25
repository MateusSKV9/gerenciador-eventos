import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useSearchParams } from "react-router";
import { EventCard } from "@/features/events/components/EventCard/EventCard";
import { EventRow } from "@/features/events/components/EventRow/EventRow";
import { useToast } from "@/hooks";
import { formatDisplayDate, getDurationText, type DurationViewType } from "@/utils/date";
import { useEvents } from "@/features/events";
import type { EventType } from "@/features/events/schemas/eventSchema";

type EventBaseProps = {
	view: "card" | "list";
	event: EventType;
	daysRemaining: number;
	remainingPercentage: number;
	isMenuOpen: boolean;
	toggleMenu: () => void;
	closeMenu: () => void;
	showModal: () => void;
};

const STORAGE_KEY_PREFIX = "eventDurationView:";

function getInitialDurationView(id: string): DurationViewType {
	try {
		const saved = localStorage.getItem(`${STORAGE_KEY_PREFIX}${id}`);
		if (saved === "days" || saved === "week" || saved === "month") return saved;
	} catch {
		// ignore storage errors
	}
	return "days";
}

export function EventBase({
	view,
	event,
	daysRemaining,
	remainingPercentage,
	isMenuOpen,
	toggleMenu,
	closeMenu,
	showModal,
}: EventBaseProps) {
	const { deleteEvent, restoreEvent } = useEvents();
	const { showToast } = useToast();
	const menuRef = useRef<HTMLUListElement | null>(null);
	const [viewType, setViewType] = useState<DurationViewType>(() => getInitialDurationView(event.id));
	const [, setSearchParams] = useSearchParams();

	const handleEdit = () => {
		closeMenu();
		setSearchParams({ event: event.id });
		showModal();
	};

	const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
		const nextView = e.target.value as DurationViewType;
		setViewType(nextView);
		try {
			localStorage.setItem(`${STORAGE_KEY_PREFIX}${event.id}`, nextView);
		} catch {
			// ignore storage errors
		}
	};

	const handleDelete = () => {
		closeMenu();
		const snapshot = { ...event };
		deleteEvent(event.id);
		showToast(`Evento "${event.name}" removido.`, {
			actionLabel: "Desfazer",
			onAction: () => restoreEvent(snapshot),
		});
	};

	useEffect(() => {
		function handleClickOutside(e: MouseEvent) {
			if (menuRef.current && isMenuOpen && e.target instanceof Node && !menuRef.current.contains(e.target)) {
				closeMenu();
			}
		}

		document.addEventListener("click", handleClickOutside);
		return () => {
			document.removeEventListener("click", handleClickOutside);
		};
	}, [isMenuOpen, closeMenu]);

	const durationText = getDurationText(event.expirationDate, daysRemaining, viewType);
	const formattedDate = formatDisplayDate(event.expirationDate);

	const commonProps = {
		id: event.id,
		name: event.name,
		categoryId: event.categoryId,
		description: event.description,
		daysRemaining,
		remainingPercentage,
		isMenuOpen,
		toggleMenu,
		ref: menuRef,
		handleChange,
		handleEdit,
		handleDelete,
		viewType,
		durationText,
		formattedDate,
	};

	return view === "card" ? <EventCard {...commonProps} /> : <EventRow {...commonProps} />;
}
