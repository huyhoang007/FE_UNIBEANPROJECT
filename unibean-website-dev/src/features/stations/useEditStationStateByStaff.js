import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateStationState } from "../../store/api/apiStations";

export function useEditStationStateByStaff(stationId) {
  const queryClient = useQueryClient();

  const { mutate: editStationStateByStaff, isLoading: isEditingState } =
    useMutation({
      mutationFn: (stateId) => updateStationState(stationId, stateId),
      onSuccess: () => {
        toast.success("Cập nhật trạng thái trạm nhận hàng thành công");
        queryClient.invalidateQueries({ queryKey: ["stations"] });
        queryClient.refetchQueries({
          queryKey: ["station"],
          specificKey: stationId,
        });
      },
      onError: (err) => toast.error(err.message),
    });

  return { isEditingState, editStationStateByStaff };
}
