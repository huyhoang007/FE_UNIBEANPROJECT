import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { createEditArea } from "../../store/api/apiAreas";

export function useEditArea() {
  const queryClient = useQueryClient();
  const { areaId } = useParams();

  const { mutate: editArea, isLoading: isEditing } = useMutation({
    mutationFn: ({ newAreaData, id }) => createEditArea(newAreaData, id),
    onSuccess: () => {
      toast.success("Chỉnh sửa khu vực thành công");
      queryClient.invalidateQueries({ queryKey: ["areas"] });
      queryClient.refetchQueries({ queryKey: ["area"], specificKey: areaId });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isEditing, editArea };
}
