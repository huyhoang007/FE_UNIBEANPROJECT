import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { createEditVoucher } from "../../store/api/apiVouchers";

export function useEditVoucher() {
  const queryClient = useQueryClient();
  const { voucherId } = useParams();
  const navigate = useNavigate();

  const { mutate: editVoucher, isLoading: isEditing } = useMutation({
    mutationFn: ({ newVoucherData, id }) =>
      createEditVoucher(newVoucherData, id),
    onSuccess: () => {
      toast.success("Voucher cập nhật thành công");
      queryClient.invalidateQueries({ queryKey: ["vouchersByVoucherId"] });
      queryClient.refetchQueries({
        queryKey: ["voucher"],
        specificKey: voucherId,
      });
      navigate(`/vouchers/${voucherId}`);
    },
    onError: (err) => toast.error(err.message),
  });
  return { isEditing, editVoucher };
}
