import { useQuery } from "@tanstack/react-query";
import { getStudentFilter } from "../../store/api/apiStudents";

export function useFilterStudent() {

    const {
        isLoading,
        data: students,
        error
    } = useQuery({
        queryKey: ["studentFilter"],
        queryFn: () => getStudentFilter()
    });

    return { isLoading, students, error };
}
