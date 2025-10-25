import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { createEditStation } from "../../store/api/apiStations";

export function useEditStation() {
  const queryClient = useQueryClient();
  const { stationId } = useParams();

  const { mutate: editStation, isLoading: isEditing } = useMutation({
    mutationFn: ({ newStationData, id }) =>
      createEditStation(newStationData, id),
    onSuccess: () => {
      toast.success("Trạm nhận hàng cập nhật thành công");
      queryClient.invalidateQueries({ queryKey: ["stations"] });
      queryClient.refetchQueries({
        queryKey: ["station"],
        specificKey: stationId,
      });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isEditing, editStation };
}
