import { isBefore, isValid, parseISO, startOfDay } from "date-fns";
import z from "zod";

const isTodayOrFuture = (dateStr: string) => {
	const parsed = parseISO(dateStr);
	if (!isValid(parsed)) return false;
	return !isBefore(startOfDay(parsed), startOfDay(new Date()));
};

export const EventSchema = z.object({
	id: z.string().min(1),
	name: z.string().trim().min(1, "Nome é obrigatório").max(80, "Máximo de 80 caracteres"),

	expirationDate: z
		.string()
		.min(1, "Data de expiração é obrigatória")
		.refine((date) => isValid(parseISO(date)), { message: "Data inválida" })
		.refine(isTodayOrFuture, { message: "A data deve ser hoje ou futura" }),

	creationDate: z.string().min(1),

	categoryId: z.string().optional(),

	description: z.string().max(150, "Máximo de 150 caracteres").optional(),
});
export type EventType = z.infer<typeof EventSchema>;

export const EventDataSchema = EventSchema.omit({ id: true, creationDate: true });
export type EventData = z.infer<typeof EventDataSchema>;

/**
 * Schema para o formulário de eventos: permite manter a data original ao editar um evento já expirado.
 */
export const createEventFormSchema = (originalExpirationDate?: string) =>
	EventDataSchema.omit({ expirationDate: true }).extend({
		expirationDate: z
			.string()
			.min(1, "Data de expiração é obrigatória")
			.refine((date) => isValid(parseISO(date)), { message: "Data inválida" })
			.refine((date) => date === originalExpirationDate || isTodayOrFuture(date), {
				message: "A data deve ser hoje ou futura",
			}),
	});
