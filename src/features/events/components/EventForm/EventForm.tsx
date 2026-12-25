import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createEventFormSchema, type EventData, type EventType } from "@/features/events/schemas/eventSchema";
import { Form, Input, Select, SubmitButton } from "@/shared";
import { useCategories } from "@/features/categories";
import { useEvents } from "@/features/events/hooks/useEvents";
import { useToast } from "@/hooks";
import styles from "./EventForm.module.css";

type EventFormProps = {
	close: () => void;
	eventData?: EventType;
	textSubmitButton: string;
};

export function EventForm({ close, eventData, textSubmitButton }: EventFormProps) {
	const { createEvent, updateEvent } = useEvents();
	const { categories } = useCategories();
	const { showToast } = useToast();

	const schema = useMemo(() => createEventFormSchema(eventData?.expirationDate), [eventData?.expirationDate]);

	const {
		register,
		control,
		formState: { errors },
		handleSubmit,
	} = useForm<EventData>({
		resolver: zodResolver(schema),
		defaultValues: eventData || { name: "", expirationDate: "", categoryId: "", description: "" },
	});

	const descriptionValue = useWatch({ control, name: "description" }) || "";

	const handleOnSubmit = (data: EventData) => {
		if (eventData?.id) {
			updateEvent(eventData.id, { ...data });
			showToast(`Evento "${data.name}" atualizado.`);
		} else {
			createEvent({ ...data });
			showToast(`Evento "${data.name}" criado.`);
		}
		close();
	};

	return (
		<Form onSubmit={handleSubmit(handleOnSubmit)}>
			<Input
				id="name"
				type="text"
				label="Nome do evento"
				placeholder="Digite o nome do evento"
				error={errors.name?.message}
				{...register("name")}
			/>

			<div className={styles.wrapper}>
				<Input
					id="expirationDate"
					label="Data do evento"
					type="date"
					error={errors.expirationDate?.message}
					{...register("expirationDate")}
				/>
				<Select id="categoryId" label="Categoria" options={categories} {...register("categoryId")} />
			</div>

			<div className={styles.textarea_group}>
				<div className={styles.textarea_header}>
					<label className={styles.label} htmlFor="description">
						Descrição
					</label>
					<span className={styles.char_count}>{descriptionValue.length}/150</span>
				</div>
				<div className={styles.container_textarea}>
					<textarea
						id="description"
						maxLength={150}
						className={`${styles.textarea} ${errors.description ? styles.textarea_error : ""}`.trim()}
						placeholder="Digite alguma anotação ou observação (opcional)"
						aria-invalid={Boolean(errors.description)}
						{...register("description")}
					/>
					{errors.description && (
						<span className={styles.error_text} role="alert">
							{errors.description.message}
						</span>
					)}
				</div>
			</div>
			<SubmitButton text={textSubmitButton} />
		</Form>
	);
}
