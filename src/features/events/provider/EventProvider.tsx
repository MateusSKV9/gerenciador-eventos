import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { EventContext } from "@/features/events/hooks/useEvents";
import type { EventData, EventType } from "@/features/events/schemas/eventSchema";
import { getTodayLocalDateString } from "@/utils/date";

const initialEvents: EventType[] = [
	{
		id: "1",
		name: "Evento Importante",
		categoryId: "1",
		description: "Este é um evento importante.",
		creationDate: "2026-01-18",
		expirationDate: "2026-01-21",
	},
	{
		id: "2",
		name: "Desenvolver Landing Page",
		categoryId: "2",
		description: "Em React.",
		creationDate: "2026-01-19",
		expirationDate: "2026-02-01",
	},
	{
		id: "3",
		name: "Aniversário de React",
		categoryId: "3",
		description: "Hello, World!",
		creationDate: "2026-01-01",
		expirationDate: "2026-06-01",
	},
];

function loadStoredEvents(): EventType[] {
	try {
		const stored = localStorage.getItem("events");
		if (!stored) return initialEvents;
		const parsed = JSON.parse(stored);
		return Array.isArray(parsed) ? parsed : initialEvents;
	} catch {
		return initialEvents;
	}
}

type EventProviderProps = {
	children: ReactNode;
};

export function EventProvider({ children }: EventProviderProps) {
	const [events, setEvents] = useState<EventType[]>(loadStoredEvents);

	const createEvent = useCallback((data: EventData): EventType => {
		const newEvent: EventType = {
			...data,
			id: crypto.randomUUID(),
			creationDate: getTodayLocalDateString(),
		};
		setEvents((prev) => [...prev, newEvent]);
		return newEvent;
	}, []);

	const getEvent = useCallback((id: string) => events.find((event) => event.id === id), [events]);

	const updateEvent = useCallback(
		(id: string, updatedEvent: EventData) =>
			setEvents((prev) => prev.map((event) => (event.id === id ? { ...event, ...updatedEvent } : event))),
		[]
	);

	const deleteEvent = useCallback((id: string) => setEvents((prev) => prev.filter((event) => event.id !== id)), []);

	const restoreEvent = useCallback((event: EventType) => {
		setEvents((prev) => (prev.some((item) => item.id === event.id) ? prev : [...prev, event]));
	}, []);

	const clearCategoryFromEvents = useCallback((categoryId: string) => {
		setEvents((prev) => prev.map((event) => (event.categoryId === categoryId ? { ...event, categoryId: "" } : event)));
	}, []);

	const replaceEvents = useCallback((nextEvents: EventType[]) => {
		setEvents(nextEvents);
	}, []);

	useEffect(() => {
		localStorage.setItem("events", JSON.stringify(events));
	}, [events]);

	const value = useMemo(
		() => ({
			events,
			createEvent,
			getEvent,
			updateEvent,
			deleteEvent,
			restoreEvent,
			clearCategoryFromEvents,
			replaceEvents,
		}),
		[events, createEvent, getEvent, updateEvent, deleteEvent, restoreEvent, clearCategoryFromEvents, replaceEvents]
	);

	return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
}
