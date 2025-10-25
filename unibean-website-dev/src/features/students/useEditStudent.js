import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { createEditStudent } from "../../store/api/apiStudents";

export function useEditStudent() {
  const queryClient = useQueryClient();
  const { studentId } = useParams();

  const { mutate: editStudent, isLoading: isEditing } = useMutation({
    mutationFn: ({ newStudentData, id }) =>
      createEditStudent(newStudentData, id),
    onSuccess: () => {
      toast.success("Thông tin sinh viên cập nhật thành công");
      queryClient.invalidateQueries({ queryKey: ["students"] });
      queryClient.refetchQueries({
        queryKey: ["student"],
        specificKey: studentId,
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isEditing, editStudent };
}
