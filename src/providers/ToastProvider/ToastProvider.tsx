import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { ToastContext, type ToastItem } from "@/hooks/useToast";
import { Toast } from "@/providers/ToastProvider/components/Toast";
import styles from "./ToastProvider.module.css";

type ToastProviderProps = {
	children: ReactNode;
};

export function ToastProvider({ children }: ToastProviderProps) {
	const [toasts, setToasts] = useState<ToastItem[]>([]);
	const timersRef = useRef<Map<string, number>>(new Map());

	const dismissToast = useCallback((id: string) => {
		const timer = timersRef.current.get(id);

		if (timer !== undefined) {
			window.clearTimeout(timer);
			timersRef.current.delete(id);
		}

		setToasts((prev) => prev.filter((item) => item.id !== id));
	}, []);

	const showToast = useCallback(
		(
			message: string,
			options?: {
				actionLabel?: string;
				onAction?: () => void;
				duration?: number;
			}
		) => {
			const id = crypto.randomUUID();
			const duration = options?.duration ?? 5000;

			setToasts((prev) => [
				...prev.slice(-2),
				{
					id,
					message,
					actionLabel: options?.actionLabel,
					onAction: options?.onAction,
				},
			]);

			const timer = window.setTimeout(() => {
				dismissToast(id);
			}, duration);

			timersRef.current.set(id, timer);
		},
		[dismissToast]
	);

	const value = useMemo(() => ({ showToast }), [showToast]);

	return (
		<ToastContext.Provider value={value}>
			{children}

			{toasts.length > 0 && (
				<div className={styles.container} role="status" aria-live="polite">
					{toasts.map((toast) => (
						<Toast key={toast.id} toast={toast} onDismiss={dismissToast} />
					))}
				</div>
			)}
		</ToastContext.Provider>
	);
}
