import { Icon } from "../Icon/Icon";
import styles from "./ItemMenu.module.css";

type ItemMenuProps = {
	eventExpired?: boolean;
	onDelete: () => void;
	onEdit: () => void;
} & React.ComponentProps<"ul">;

export function ItemMenu({ eventExpired, onDelete, onEdit, ref }: ItemMenuProps) {
	return (
		<ul ref={ref} role="menu" className={`${styles.list} ${eventExpired ? styles.expired : ""}`.trim()}>
			<li className={styles.item} role="none">
				<button onClick={onEdit} className={styles.button} type="button" role="menuitem">
					<Icon variant="edit" width={16} height={16} />
					<span>Editar</span>
				</button>
			</li>
			<li className={styles.item} role="none">
				<button onClick={onDelete} className={`${styles.button} ${styles.delete}`} type="button" role="menuitem">
					<Icon variant="remove" width={16} height={16} />
					<span>Apagar</span>
				</button>
			</li>
		</ul>
	);
}
