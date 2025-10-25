import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditVoucherType } from "../../../store/api/apiVoucherType";
import { useParams } from "react-router-dom";

export function useEditVoucherType() {
  const queryClient = useQueryClient();
  const { voucherTypeId } = useParams();

  const { mutate: editVoucherType, isLoading: isEditing } = useMutation({
    mutationFn: ({ newVoucherTypeData, id }) =>
      createEditVoucherType(newVoucherTypeData, id),
    onSuccess: () => {
      toast.success("Chỉnh sửa loại khuyến mãi thành công");
      queryClient.invalidateQueries({
        queryKey: ["vouchersType"],
      });

      queryClient.refetchQueries({
        queryKey: ["voucherType"],
        specificKey: voucherTypeId,
      });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isEditing, editVoucherType };
}
