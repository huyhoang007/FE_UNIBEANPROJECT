import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getMajorById } from "../../../store/api/apiMajors";

export function useMajorDetails() {
    const { majorId } = useParams();
    const {
        isLoading,
        data: major,
        error,
    } = useQuery({
        queryKey: ["major", majorId],
        queryFn: () => getMajorById(majorId),
        retry: false,
    });

    return { isLoading, error, major };
}
