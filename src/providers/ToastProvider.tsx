import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { ToastContext, type ToastItem } from "@/hooks/useToast";
import { Icon } from "@/shared/components/Icon/Icon";
import styles from "./ToastProvider.module.css";

type ToastProviderProps = {
	children: ReactNode;
};

export function ToastProvider({ children }: ToastProviderProps) {
	const [toasts, setToasts] = useState<ToastItem[]>([]);
	const timersRef = useRef<Map<string, number>>(new Map());

	const dismissToast = useCallback((id: string) => {
		const timer = timersRef.current.get(id);
    
		if (timer) {
			window.clearTimeout(timer);
			timersRef.current.delete(id);
		}
		setToasts((prev) => prev.filter((item) => item.id !== id));
	}, []);

	const showToast = useCallback(
		(message: string, options?: { actionLabel?: string; onAction?: () => void; duration?: number }) => {
			const id = crypto.randomUUID();
			const duration = options?.duration ?? 5000;

			setToasts((prev) => [
				...prev.slice(-2),
				{ id, message, actionLabel: options?.actionLabel, onAction: options?.onAction },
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
						<div key={toast.id} className={styles.toast}>
							<span className={styles.message}>{toast.message}</span>
							<div className={styles.actions}>
								{toast.actionLabel && toast.onAction && (
									<button
										type="button"
										className={styles.action_btn}
										onClick={() => {
											toast.onAction?.();
											dismissToast(toast.id);
										}}
									>
										<Icon variant="undo" width={14} height={14} />
										{toast.actionLabel}
									</button>
								)}
								<button
									type="button"
									className={styles.close_btn}
									aria-label="Fechar notificação"
									onClick={() => dismissToast(toast.id)}
								>
									<Icon variant="close" width={15} height={15} />
								</button>
							</div>
						</div>
					))}
				</div>
			)}
		</ToastContext.Provider>
	);
}
