import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteBrandById } from "../../store/api/apiBrands";

export function useDeleteBrand() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteBrand } = useMutation({
    mutationFn: deleteBrandById,
    onSuccess: () => {
      toast.success("Thương hiệu xóa thành công");
      queryClient.invalidateQueries({
        queryKey: ["brands"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteBrand };
}
