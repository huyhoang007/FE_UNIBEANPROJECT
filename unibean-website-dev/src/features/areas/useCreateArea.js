import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditArea } from "../../store/api/apiAreas";

export function useCreateArea() {
  const queryClient = useQueryClient();

  const { mutate: createArea, isLoading: isCreating } = useMutation({
    mutationFn: createEditArea,
    onSuccess: () => {
      toast.success("Khu vực mới tạo thành công");
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isCreating, createArea };
}
