import { createContext, useContext } from "react";

export type ToastItem = {
	id: string;
	message: string;
	actionLabel?: string;
	onAction?: () => void;
};

type ToastOptions = {
	actionLabel?: string;
	onAction?: () => void;
	duration?: number;
};

type ToastContextType = {
	showToast: (message: string, options?: ToastOptions) => void;
};

export const ToastContext = createContext<ToastContextType | null>(null);

export const useToast = () => {
	const context = useContext(ToastContext);

	if (!context) {
		throw new Error("useToast deve ser usado dentro de um ToastProvider");
	}

	return context;
};
