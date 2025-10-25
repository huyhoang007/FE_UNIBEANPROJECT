import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteStudentById } from "../../store/api/apiStudents";

export function useDeleteStudent() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteStudent } = useMutation({
    mutationFn: deleteStudentById,
    onSuccess: () => {
      toast.success("Xóa sinh viên thành công");
      queryClient.invalidateQueries({
        queryKey: ["students"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteStudent };
}
