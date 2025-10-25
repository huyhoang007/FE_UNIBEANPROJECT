import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditVoucherType } from "../../../store/api/apiVoucherType";

export function useCreateVoucherType() {
  const queryClient = useQueryClient();

  const { mutate: createVoucherType, isLoading: isCreating } = useMutation({
    mutationFn: createEditVoucherType,
    onSuccess: () => {
      toast.success("Loại khuyến mãi mới tạo thành công");
      queryClient.invalidateQueries({ queryKey: ["vouchersType"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isCreating, createVoucherType };
}
