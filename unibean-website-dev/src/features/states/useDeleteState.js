import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteStateById } from "../../store/api/apiStates";

export function useDeleteState() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteState } = useMutation({
    mutationFn: deleteStateById,
    onSuccess: () => {
      toast.success("State successfully deleted");
      queryClient.invalidateQueries({
        queryKey: ["states"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteState };
}
