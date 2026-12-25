import { createContext, useContext } from "react";

export type ThemeMode = "light" | "dark";

type ThemeContextType = {
	theme: ThemeMode;
	toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const useTheme = () => {
	const context = useContext(ThemeContext);

	if (!context) {
		throw new Error("useTheme deve ser usado dentro de um ThemeProvider");
	}

	return context;
};
