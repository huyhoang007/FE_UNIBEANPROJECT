import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteAreaById } from "../../store/api/apiAreas";

export function useDeleteArea() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteArea } = useMutation({
    mutationFn: deleteAreaById,
    onSuccess: () => {
      toast.success("Khu vực đã được xóa thành công");
      queryClient.invalidateQueries({
        queryKey: ["areas"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteArea };
}
