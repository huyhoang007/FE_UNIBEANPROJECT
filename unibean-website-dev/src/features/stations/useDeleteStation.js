import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteStationById } from "../../store/api/apiStations";

export function useDeleteStation() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteStation } = useMutation({
    mutationFn: deleteStationById,
    onSuccess: () => {
      toast.success("Trạm nhận hàng xóa thành công");
      queryClient.invalidateQueries({
        queryKey: ["stations"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteStation };
}
