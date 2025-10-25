import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditState } from "../../store/api/apiStates";

export function useEditState() {
  const queryClient = useQueryClient();

  const { mutate: editState, isLoading: isEditing } = useMutation({
    mutationFn: ({ newStateData, id }) => createEditState(newStateData, id),
    onSuccess: () => {
      toast.success("Trạng thái đơn hàng cập nhật thành công");
      queryClient.invalidateQueries({
        queryKey: ["states"],
      });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isEditing, editState };
}
