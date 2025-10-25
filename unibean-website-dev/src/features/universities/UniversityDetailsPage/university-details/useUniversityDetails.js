import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getUniversityById } from "../../../../store/api/apiUniversities";

export function useUniversityDetails() {
    const { universityId } = useParams();
    const {
        isLoading,
        data: university,
        error,
    } = useQuery({
        queryKey: ["university", universityId],
        queryFn: () => getUniversityById(universityId),
        retry: false,
    });

    return { isLoading, error, university };
}
