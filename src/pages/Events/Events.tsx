import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { CreateEventModal, EventBase, useEvents } from "@/features/events";
import { SORTERS, useSorter, type SortKeyType } from "@/hooks/useSorter";
import { Button, Icon, SectionHeader } from "@/shared";
import { getDaysRemaining, getRemainingProgressPercentage } from "@/utils/date";
import { useCategories } from "@/features/categories";
import { useModal, useToast } from "@/hooks";
import styles from "./Events.module.css";

type DisplayType = "card" | "list";
type StatusFilterType = "all" | "active" | "upcoming" | "expired";

const CONTAINER_STYLE: Record<DisplayType, string> = {
	card: styles.container_events,
	list: styles.list_events,
};

export function Events() {
	const { events, replaceEvents } = useEvents();
	const { categories, replaceCategories } = useCategories();
	const { isCreateModalOpen, showModal, closeModal } = useModal();
	const { showToast } = useToast();
	const fileInputRef = useRef<HTMLInputElement | null>(null);

	const [openMenuId, setOpenMenuId] = useState<string | null>(null);
	const [searchQuery, setSearchQuery] = useState("");
	const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
	const [statusFilter, setStatusFilter] = useState<StatusFilterType>("all");
	const [typeDisplay, setTypeDisplay] = useState<DisplayType>(
		() => (localStorage.getItem("typeDisplay") as DisplayType) || "card"
	);

	const { sortedEvents, sortKey, setSortKey } = useSorter({
		events,
		getDaysRemaining,
	});

	useEffect(() => {
		localStorage.setItem("typeDisplay", typeDisplay);
	}, [typeDisplay]);

	const summary = useMemo(() => {
		let active = 0;
		let upcomingWeek = 0;
		let expired = 0;

		for (const event of events) {
			const days = getDaysRemaining(event.expirationDate);
			if (days < 0) {
				expired++;
			} else {
				active++;
				if (days <= 7) upcomingWeek++;
			}
		}

		return { total: events.length, active, upcomingWeek, expired };
	}, [events]);

	const filteredEvents = useMemo(() => {
		const normalizedQuery = searchQuery.trim().toLowerCase();

		return sortedEvents.filter((event) => {
			if (normalizedQuery) {
				const matchesName = event.name.toLowerCase().includes(normalizedQuery);
				const matchesDesc = (event.description || "").toLowerCase().includes(normalizedQuery);
				if (!matchesName && !matchesDesc) return false;
			}

			if (selectedCategoryId !== "all") {
				if (selectedCategoryId === "none" && event.categoryId) return false;
				if (selectedCategoryId !== "none" && event.categoryId !== selectedCategoryId) return false;
			}

			if (statusFilter !== "all") {
				const days = getDaysRemaining(event.expirationDate);
				if (statusFilter === "active" && days < 0) return false;
				if (statusFilter === "upcoming" && (days < 0 || days > 7)) return false;
				if (statusFilter === "expired" && days >= 0) return false;
			}

			return true;
		});
	}, [sortedEvents, searchQuery, selectedCategoryId, statusFilter]);

	const hasActiveFilters = searchQuery.trim() !== "" || selectedCategoryId !== "all" || statusFilter !== "all";

	const clearFilters = () => {
		setSearchQuery("");
		setSelectedCategoryId("all");
		setStatusFilter("all");
	};

	const handleExportBackup = () => {
		const payload = {
			exportedAt: new Date().toISOString(),
			events,
			categories,
		};
		const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `gerenciador-eventos-backup-${new Date().toISOString().slice(0, 10)}.json`;
		link.click();
		URL.revokeObjectURL(url);
		showToast("Backup exportado em JSON.");
	};

	const handleImportBackup = async (e: ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;

		try {
			const text = await file.text();
			const parsed = JSON.parse(text);

			if (!Array.isArray(parsed?.events) || !Array.isArray(parsed?.categories)) {
				showToast("Arquivo de backup inválido.");
				return;
			}

			replaceCategories(parsed.categories);
			replaceEvents(parsed.events);
			showToast(`Backup importado (${parsed.events.length} eventos).`);
		} catch {
			showToast("Não foi possível ler o arquivo de backup.");
		}
	};

	return (
		<section className={styles.section}>
			<SectionHeader title="Eventos">
				<Button variant="primary" onClick={showModal}>
					<Icon variant="plus" width={16} height={16} />
					<span>Novo Evento</span>
				</Button>

				<div className={styles.segmented} role="group" aria-label="Modo de visualização">
					<button
						type="button"
						className={`${styles.segment_btn} ${typeDisplay === "card" ? styles.segment_active : ""}`.trim()}
						onClick={() => setTypeDisplay("card")}
						aria-pressed={typeDisplay === "card"}
						title="Visualização em cards"
					>
						<Icon variant="grid" width={16} height={16} />
						<span>Cards</span>
					</button>
					<button
						type="button"
						className={`${styles.segment_btn} ${typeDisplay === "list" ? styles.segment_active : ""}`.trim()}
						onClick={() => setTypeDisplay("list")}
						aria-pressed={typeDisplay === "list"}
						title="Visualização em lista"
					>
						<Icon variant="list" width={16} height={16} />
						<span>Lista</span>
					</button>
				</div>

				<div className={styles.sort_wrapper}>
					<label htmlFor="sortKey" className="sr-only">
						Ordenar eventos
					</label>
					<select
						value={sortKey}
						id="sortKey"
						onChange={(e) => setSortKey(e.target.value as SortKeyType)}
						className={styles.sortSelect}
						title="Ordenação"
					>
						<option value="">Sem ordenação</option>
						{Object.entries(SORTERS).map(([key, { label }]) => (
							<option key={key} value={key}>
								{label}
							</option>
						))}
					</select>
					<Icon variant="chevronDown" width={14} height={14} className={styles.sort_icon} />
				</div>

				<div className={styles.backup_actions}>
					<button
						type="button"
						className={styles.icon_action_btn}
						onClick={handleExportBackup}
						title="Exportar backup (JSON)"
						aria-label="Exportar backup em JSON"
					>
						<Icon variant="download" width={16} height={16} />
					</button>
					<button
						type="button"
						className={styles.icon_action_btn}
						onClick={() => fileInputRef.current?.click()}
						title="Importar backup (JSON)"
						aria-label="Importar backup em JSON"
					>
						<Icon variant="upload" width={16} height={16} />
					</button>
					<input
						ref={fileInputRef}
						type="file"
						accept="application/json,.json"
						className="sr-only"
						aria-label="Selecionar arquivo de backup em JSON"
						onChange={handleImportBackup}
					/>
				</div>
			</SectionHeader>

			{events.length > 0 && (
				<>
					<div className={styles.kpi_grid}>
						<button
							type="button"
							onClick={() => setStatusFilter("all")}
							className={`${styles.kpi_card} ${statusFilter === "all" ? styles.kpi_active : ""}`.trim()}
						>
							<span className={styles.kpi_label}>Total</span>
							<strong className={styles.kpi_value}>{summary.total}</strong>
						</button>
						<button
							type="button"
							onClick={() => setStatusFilter("active")}
							className={`${styles.kpi_card} ${statusFilter === "active" ? styles.kpi_active : ""}`.trim()}
						>
							<span className={styles.kpi_label}>Ativos</span>
							<strong className={`${styles.kpi_value} ${styles.kpi_success}`}>{summary.active}</strong>
						</button>
						<button
							type="button"
							onClick={() => setStatusFilter("upcoming")}
							className={`${styles.kpi_card} ${statusFilter === "upcoming" ? styles.kpi_active : ""}`.trim()}
						>
							<span className={styles.kpi_label}>Próx. 7 dias</span>
							<strong className={`${styles.kpi_value} ${styles.kpi_warning}`}>{summary.upcomingWeek}</strong>
						</button>
						<button
							type="button"
							onClick={() => setStatusFilter("expired")}
							className={`${styles.kpi_card} ${statusFilter === "expired" ? styles.kpi_active : ""}`.trim()}
						>
							<span className={styles.kpi_label}>Expirados</span>
							<strong className={`${styles.kpi_value} ${styles.kpi_danger}`}>{summary.expired}</strong>
						</button>
					</div>

					<div className={styles.filters_bar}>
						<div className={styles.search_box}>
							<Icon variant="search" width={16} height={16} className={styles.search_icon} />
							<label htmlFor="event-search" className="sr-only">
								Buscar eventos
							</label>
							<input
								id="event-search"
								type="search"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								placeholder="Buscar por nome ou descrição..."
								className={styles.search_input}
							/>
						</div>

						<div className={styles.chips_scroll} role="group" aria-label="Filtrar por categoria">
							<button
								type="button"
								onClick={() => setSelectedCategoryId("all")}
								className={`${styles.chip} ${selectedCategoryId === "all" ? styles.chip_active : ""}`.trim()}
							>
								Todas categorias
							</button>
							{categories.map((cat) => (
								<button
									key={cat.id}
									type="button"
									onClick={() => setSelectedCategoryId(cat.id)}
									className={`${styles.chip} ${selectedCategoryId === cat.id ? styles.chip_active : ""}`.trim()}
								>
									<span className={styles.chip_dot} style={{ backgroundColor: cat.color }} aria-hidden="true" />
									<span>{cat.name}</span>
								</button>
							))}
							<button
								type="button"
								onClick={() => setSelectedCategoryId("none")}
								className={`${styles.chip} ${selectedCategoryId === "none" ? styles.chip_active : ""}`.trim()}
							>
								Sem categoria
							</button>
							{hasActiveFilters && (
								<button type="button" onClick={clearFilters} className={styles.clear_btn}>
									Limpar filtros
								</button>
							)}
						</div>
					</div>
				</>
			)}

			{filteredEvents.length > 0 ? (
				<div className={CONTAINER_STYLE[typeDisplay]}>
					{filteredEvents.map((event) => {
						const daysRemaining = getDaysRemaining(event.expirationDate);
						const remainingPercentage = getRemainingProgressPercentage(event.creationDate, event.expirationDate);

						return (
							<EventBase
								key={event.id}
								view={typeDisplay}
								event={event}
								daysRemaining={daysRemaining}
								remainingPercentage={remainingPercentage}
								isMenuOpen={openMenuId === event.id}
								toggleMenu={() => setOpenMenuId((prev) => (prev === event.id ? null : event.id))}
								closeMenu={() => setOpenMenuId(null)}
								showModal={showModal}
							/>
						);
					})}
				</div>
			) : (
				<div className={styles.empty_state}>
					<div className={styles.empty_icon} aria-hidden="true">
						<Icon variant={hasActiveFilters ? "search" : "calendar"} width={28} height={28} />
					</div>
					<h2 className={styles.empty_title}>
						{hasActiveFilters ? "Nenhum evento encontrado" : "Sem eventos registrados"}
					</h2>
					<p className={styles.empty_text}>
						{hasActiveFilters
							? "Tente ajustar a busca ou limpar os filtros selecionados."
							: "Crie seu primeiro evento para acompanhar os prazos por aqui."}
					</p>
					{hasActiveFilters ? (
						<Button onClick={clearFilters}>Limpar filtros</Button>
					) : (
						<Button variant="primary" onClick={showModal}>
							<Icon variant="plus" width={16} height={16} />
							<span>Criar primeiro evento</span>
						</Button>
					)}
				</div>
			)}

			{isCreateModalOpen && <CreateEventModal close={closeModal} />}
		</section>
	);
}
