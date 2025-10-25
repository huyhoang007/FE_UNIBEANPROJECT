import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditStudent } from "../../store/api/apiStudents";

export function useCreateStudent() {
  const queryClient = useQueryClient();

  const { mutate: createStudent, isLoading: isCreating } = useMutation({
    mutationFn: createEditStudent,
    onSuccess: () => {
      toast.success("Sinh viên mới tạo thành công");
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
    onError: (err) => toast.error(err.message),
  });
  return { isCreating, createStudent };
}
