import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getStudentById } from "../../store/api/apiStudents";

export function useStudent() {
  const { studentId } = useParams();
  const {
    isLoading,
    data: student,
    error,
  } = useQuery({
    queryKey: ["student"],
    queryFn: () => getStudentById(studentId),
    retry: false,
  });

  return { isLoading, error, student };
}
