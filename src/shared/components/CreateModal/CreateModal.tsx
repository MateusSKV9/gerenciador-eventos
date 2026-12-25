import { createPortal } from "react-dom";
import { useEffect, useId, type ReactNode } from "react";
import { Icon } from "@/shared/components/Icon/Icon";
import styles from "./CreateModal.module.css";

type CreateModalProps = {
	title: string;
	close: () => void;
	children: ReactNode;
};

export function CreateModal({ title, close, children }: CreateModalProps) {
	const titleId = useId();

	useEffect(() => {
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				close();
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [close]);

	const modalRoot = document.getElementById("modal-root") ?? document.body;

	return createPortal(
		<div onClick={close} className={styles.overlay}>
			<div
				onClick={(e) => e.stopPropagation()}
				className={styles.modal}
				role="dialog"
				aria-modal="true"
				aria-labelledby={titleId}
			>
				<header className={styles.header}>
					<h2 id={titleId} className={styles.title}>
						{title}
					</h2>

					<button
						className={styles.close_button}
						onClick={close}
						type="button"
						aria-label="Fechar modal"
						title="Fechar"
					>
						<Icon variant="close" width={18} height={18} />
					</button>
				</header>

				<div className={styles.body}>{children}</div>
			</div>
		</div>,
		modalRoot
	);
}
