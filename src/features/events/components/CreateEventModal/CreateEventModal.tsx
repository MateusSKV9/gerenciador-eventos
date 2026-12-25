import { useEvents } from "@/features/events";
import { EventForm } from "@/features/events/components/EventForm/EventForm";
import { CreateModal } from "@/shared";
import { useCallback } from "react";
import { useSearchParams } from "react-router";

type CreateEventModalProps = {
	close: () => void;
};

export default function CreateEventModal({ close }: CreateEventModalProps) {
	const { getEvent } = useEvents();
	const [searchParams, setSearchParams] = useSearchParams();
	const id = searchParams.get("event");
	const eventData = id ? getEvent(id) : undefined;

	const handleClose = useCallback(() => {
		close();
		if (id) setSearchParams({});
	}, [close, id, setSearchParams]);

	return (
		<CreateModal title={eventData ? "Editando Evento" : "Novo Evento"} close={handleClose}>
			<EventForm
				key={id || "new"}
				eventData={eventData}
				close={handleClose}
				textSubmitButton={eventData ? "Salvar alterações" : "Criar evento"}
			/>
		</CreateModal>
	);
}
