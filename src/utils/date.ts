import { addMonths, differenceInDays, differenceInMonths, format, isValid, parseISO, startOfDay } from "date-fns";

export type DurationViewType = "days" | "week" | "month";

export const getTodayLocalDateString = (baseDate: Date = new Date()): string => {
	return format(baseDate, "yyyy-MM-dd");
};

export const formatDisplayDate = (dateStr: string): string => {
	if (!dateStr) return "--/--/----";
	const parsed = parseISO(dateStr);
	return isValid(parsed) ? format(parsed, "dd/MM/yyyy") : "--/--/----";
};

export const getDaysRemaining = (expirationDate: string, baseDate: Date | string = new Date()): number => {
	const today = startOfDay(typeof baseDate === "string" ? parseISO(baseDate) : baseDate);
	const end = startOfDay(parseISO(expirationDate));

	return differenceInDays(end, today);
};

export const getRemainingProgressPercentage = (
	creationDate: string,
	expirationDate: string,
	baseDate: Date | string = new Date()
): number => {
	const today = startOfDay(typeof baseDate === "string" ? parseISO(baseDate) : baseDate);
	const start = startOfDay(parseISO(creationDate));
	const end = startOfDay(parseISO(expirationDate));

	const totalDays = differenceInDays(end, start);
	const elapsed = differenceInDays(today, start);

	if (totalDays <= 0) return 0;
	const percentage = (elapsed / totalDays) * 100;

	return 100 - Math.min(Math.max(percentage, 0), 100);
};

export const getDurationText = (
	expirationDate: string,
	daysRemaining: number,
	viewType: DurationViewType,
	baseDate: Date | string = new Date()
): string => {
	if (daysRemaining === 0) return "Hoje!";
	if (daysRemaining === 1) return "Amanhã";
	if (daysRemaining === -1) return "Ontem";

	const isNegative = daysRemaining < 0;
	const prefix = isNegative ? "Há " : "";
	const absDays = Math.abs(daysRemaining);

	if (viewType === "week") {
		const weeks = Math.floor(absDays / 7);
		const remainingDays = absDays % 7;
		const dayLabel = remainingDays === 1 ? "dia" : "dias";

		if (weeks === 0) return `${prefix}${remainingDays} ${dayLabel}`;
		if (remainingDays === 0) return `${prefix}${weeks} Sem.`;
		return `${prefix}${weeks} Sem., ${remainingDays} ${dayLabel}`;
	}

	if (viewType === "month") {
		const today = startOfDay(typeof baseDate === "string" ? parseISO(baseDate) : baseDate);
		const end = startOfDay(parseISO(expirationDate));
		const [startRange, endRange] = isNegative ? [end, today] : [today, end];

		const months = isValid(end) ? differenceInMonths(endRange, startRange) : Math.floor(absDays / 30);
		const afterMonths = isValid(end) ? addMonths(startRange, months) : startRange;
		const remainingDays = isValid(end) ? Math.max(0, differenceInDays(endRange, afterMonths)) : absDays % 30;

		const monthLabel = months === 1 ? "Mês" : "Meses";
		const dayLabel = remainingDays === 1 ? "dia" : "dias";

		if (months === 0) return `${prefix}${remainingDays} ${dayLabel}`;
		if (remainingDays === 0) return `${prefix}${months} ${monthLabel}`;
		return `${prefix}${months} ${monthLabel}, ${remainingDays} ${dayLabel}`;
	}

	const dayLabel = absDays === 1 ? "dia" : "dias";
	return `${prefix}${absDays} ${dayLabel}`;
};
