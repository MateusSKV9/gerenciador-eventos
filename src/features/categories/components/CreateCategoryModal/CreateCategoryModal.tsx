import { useCallback } from "react";
import { useSearchParams } from "react-router";
import { CategoryForm } from "@/features/categories/components/CategoryForm/CategoryForm";
import { CreateModal } from "@/shared";
import { useCategories } from "@/features/categories";

type CreateCategoryModalProps = {
	closeModal: () => void;
};

export function CreateCategoryModal({ closeModal }: CreateCategoryModalProps) {
	const { getCategory } = useCategories();
	const [searchParams, setSearchParams] = useSearchParams();
	const id = searchParams.get("category");
	const categoryData = id ? getCategory(id) : undefined;

	const handleClose = useCallback(() => {
		closeModal();
		if (id) setSearchParams({});
	}, [closeModal, id, setSearchParams]);

	return (
		<CreateModal title={categoryData ? "Editando Categoria" : "Nova Categoria"} close={handleClose}>
			<CategoryForm
				key={id || "new"}
				categoryData={categoryData}
				textSubmitButton={categoryData ? "Salvar alterações" : "Criar categoria"}
				closeModal={handleClose}
			/>
		</CreateModal>
	);
}
