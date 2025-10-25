import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { createEditCategory } from "../../../store/api/apiCategories";

export function useEditCategory() {
  const queryClient = useQueryClient();
  const { categoryId } = useParams();

  const { mutate: editCategory, isLoading: isEditing } = useMutation({
    mutationFn: ({ newCategoryData, id }) =>
      createEditCategory(newCategoryData, id),
    onSuccess: () => {
      toast.success("Chỉnh sửa danh mục thành công");
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
      queryClient.refetchQueries({
        queryKey: ["category"],
        specificKey: categoryId,
      });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isEditing, editCategory };
}
