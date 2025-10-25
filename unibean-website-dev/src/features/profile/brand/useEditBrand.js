import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import storageService from "../../../services/storageService";
import { createEditBrand } from "../../../store/api/apiBrands";

export function useEditBrand() {
  const queryClient = useQueryClient();
  const brandId = storageService.getLoginId();

  const { mutate: editBrand, isLoading: isEditing } = useMutation({
    mutationFn: ({ newBrandData, id }) => createEditBrand(newBrandData, id),
    onSuccess: () => {
      toast.success("Thương hiệu cập nhật thành công");
      queryClient.invalidateQueries({ queryKey: ["brands"] });
      queryClient.refetchQueries({
        queryKey: ["brand"],
        specificKey: brandId,
      });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isEditing, editBrand };
}
