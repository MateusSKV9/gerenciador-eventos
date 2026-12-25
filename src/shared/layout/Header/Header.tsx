import { Link, NavLink, type NavLinkRenderProps } from "react-router";
import { useTheme } from "@/hooks";
import { Icon } from "@/shared/components/Icon/Icon";
import styles from "./Header.module.css";

const getNavClass = ({ isActive }: NavLinkRenderProps) =>
	isActive ? `${styles.nav_link} ${styles.active}` : styles.nav_link;

export function Header() {
	const { theme, toggleTheme } = useTheme();

	return (
		<header className={styles.header}>
			<Link className={styles.logo} to="/">
				<span className={styles.logo_badge} aria-hidden="true">
					<Icon variant="calendar" width={20} height={20} />
				</span>
				<span className={styles.logo_text}>Gerenciador de Eventos</span>
			</Link>

			<div className={styles.right}>
				<nav className={styles.nav} aria-label="Navegação principal">
					<ul className={styles.list}>
						<li>
							<NavLink className={getNavClass} to="/">
								Início
							</NavLink>
						</li>
						<li>
							<NavLink className={getNavClass} to="/categories">
								Categorias
							</NavLink>
						</li>
					</ul>
				</nav>

				<button
					type="button"
					className={styles.theme_button}
					onClick={toggleTheme}
					aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
					title={theme === "dark" ? "Tema claro" : "Tema escuro"}
				>
					<Icon variant={theme === "dark" ? "sun" : "moon"} width={18} height={18} />
				</button>
			</div>
		</header>
	);
}
