import { describe, it, expect } from "vitest";
import { getContrastTextColor } from "./color";

describe("Utils - color.ts", () => {
	it("deve retornar texto escuro (#111827) para cores claras", () => {
		expect(getContrastTextColor("#ffffff")).toBe("#111827");
		expect(getContrastTextColor("#facc15")).toBe("#111827");
		expect(getContrastTextColor("#84cc16")).toBe("#111827");
	});

	it("deve retornar texto branco (#ffffff) para cores escuras", () => {
		expect(getContrastTextColor("#000000")).toBe("#ffffff");
		expect(getContrastTextColor("#1d4ed8")).toBe("#ffffff");
		expect(getContrastTextColor("#ef4444")).toBe("#ffffff");
	});

	it("deve suportar hex de 3 dígitos e fallback para formato inválido", () => {
		expect(getContrastTextColor("#fff")).toBe("#111827");
		expect(getContrastTextColor("#111")).toBe("#ffffff");
		expect(getContrastTextColor("invalido")).toBe("#ffffff");
	});
});
