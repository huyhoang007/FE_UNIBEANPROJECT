import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCategoryById } from "../../../store/api/apiCategories";

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteCategory } = useMutation({
    mutationFn: deleteCategoryById,
    onSuccess: () => {
      toast.success("Danh mục đã được xóa thành công");
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteCategory };
}
