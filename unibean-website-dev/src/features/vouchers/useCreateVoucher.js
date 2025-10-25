import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditVoucher } from "../../store/api/apiVouchers";

export function useCreateVoucher() {
  const queryClient = useQueryClient();

  const { mutate: createVoucher, isLoading: isCreating } = useMutation({
    mutationFn: createEditVoucher,
    onSuccess: () => {
      toast.success("Voucher mới tạo thành công");
      queryClient.invalidateQueries({ queryKey: ["vouchersByBrandId"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isCreating, createVoucher };
}
