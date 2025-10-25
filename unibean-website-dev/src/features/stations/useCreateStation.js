import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditStation } from "../../store/api/apiStations";

export function useCreateStation() {
  const queryClient = useQueryClient();

  const { mutate: createStation, isLoading: isCreating } = useMutation({
    mutationFn: createEditStation,
    onSuccess: () => {
      toast.success("Trạm nhận hàng mới tạo thành công");
      queryClient.invalidateQueries({ queryKey: ["stations"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isCreating, createStation };
}
