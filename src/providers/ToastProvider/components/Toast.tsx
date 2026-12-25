import { Icon } from "@/shared/components/Icon/Icon";
import type { ToastItem } from "@/hooks/useToast";
import styles from "./Toast.module.css";

type ToastProps = {
	toast: ToastItem;
	onDismiss: (id: string) => void;
};

export function Toast({ toast, onDismiss }: ToastProps) {
	const handleAction = () => {
		toast.onAction?.();
		onDismiss(toast.id);
	};

	return (
		<div className={styles.toast}>
			<span className={styles.message}>{toast.message}</span>

			<div className={styles.actions}>
				{toast.actionLabel && toast.onAction && (
					<button type="button" className={styles.action_btn} onClick={handleAction}>
						<Icon variant="undo" width={14} height={14} />
						{toast.actionLabel}
					</button>
				)}

				<button
					type="button"
					className={styles.close_btn}
					aria-label="Fechar notificação"
					onClick={() => onDismiss(toast.id)}
				>
					<Icon variant="close" width={15} height={15} />
				</button>
			</div>
		</div>
	);
}
