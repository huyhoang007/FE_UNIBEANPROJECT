import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getCampusById } from "../../../../../store/api/apiCampuses";

export function useUniversityCampusDetails() {
    const { universityId } = useParams();
    const { campusId } = useParams();
    const {
        isLoading,
        data: universityCampus,
        error,
    } = useQuery({
        queryKey: ["universityCampus", universityId],
        queryFn: () => getCampusById(campusId),
        retry: false,
    });

    return { isLoading, error, universityCampus };
}
