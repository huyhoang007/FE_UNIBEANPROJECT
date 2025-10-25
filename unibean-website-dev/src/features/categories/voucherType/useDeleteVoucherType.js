import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteVoucherTypeById } from "../../../store/api/apiVoucherType";

export function useDeleteVoucherType() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteVoucherType } = useMutation({
    mutationFn: deleteVoucherTypeById,
    onSuccess: () => {
      toast.success("Loại khuyến mãi đã được xóa thành công");
      queryClient.invalidateQueries({
        queryKey: ["vouchersType"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteVoucherType };
}
