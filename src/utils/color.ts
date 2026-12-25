export const PRESET_CATEGORY_COLORS = [
	"#ef4444", // Vermelho
	"#f97316", // Laranja
	"#f59e0b", // Âmbar
	"#84cc16", // Lima
	"#10b981", // Esmeralda
	"#06b6d4", // Ciano
	"#3b82f6", // Azul
	"#6366f1", // Índigo
	"#8b5cf6", // Violeta
	"#ec4899", // Rosa
	"#64748b", // Ardósia
] as const;

/**
 * Calcula a luminância relativa (WCAG) de uma cor hexadecimal
 * e retorna texto escuro (#111827) ou claro (#ffffff) para garantir contraste legível.
 */
export function getContrastTextColor(hexColor: string): "#111827" | "#ffffff" {
	const cleanHex = hexColor.replace("#", "").trim();
	const expanded =
		cleanHex.length === 3
			? cleanHex
					.split("")
					.map((c) => c + c)
					.join("")
			: cleanHex;

	if (!/^[0-9a-fA-F]{6}$/.test(expanded)) {
		return "#ffffff";
	}

	const r = parseInt(expanded.slice(0, 2), 16) / 255;
	const g = parseInt(expanded.slice(2, 4), 16) / 255;
	const b = parseInt(expanded.slice(4, 6), 16) / 255;

	const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));

	const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

	return luminance > 0.45 ? "#111827" : "#ffffff";
}
