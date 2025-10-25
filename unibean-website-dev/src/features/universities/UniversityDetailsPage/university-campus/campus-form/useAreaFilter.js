import { useQuery } from "@tanstack/react-query";
import { getAreaFilter } from "../../../../../store/api/apiAreas";

export function useAreaFilter() {
    const {
        isLoading,
        data: areas,
        error,
    } = useQuery({
        queryKey: ["areaFilter"],
        queryFn: () => getAreaFilter(),
    });

    return { isLoading, error, areas };
}
