import { useQuery } from "@tanstack/react-query";
import { getCategoryFilter } from "../../store/api/apiCategories";


export function useFilterCategory() {

    const {
        isLoading,
        data: categories,
        error
    } = useQuery({
        queryKey: ["categoryFilter"],
        queryFn: () => getCategoryFilter()
    });

    return { isLoading, categories, error };
}
