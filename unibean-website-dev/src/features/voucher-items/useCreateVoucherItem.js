import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditVoucherItem } from "../../store/api/apiVoucherItems";

export function useCreateVoucherItem() {
  const queryClient = useQueryClient();

  const { mutate: createVoucherItem, isLoading: isCreating } = useMutation({
    mutationFn: createEditVoucherItem,
    onSuccess: ({ filename, responseData }) => {
      toast.success("Phiếu ưu đãi mới tạo thành công");
      if (filename) {
        queryClient.setQueryData(["filename"], filename);
      }

      if (responseData) {
        queryClient.setQueryData(["responseData"], responseData);
      }
      queryClient.invalidateQueries({ queryKey: ["voucherItemsByBrandId"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isCreating, createVoucherItem };
}
