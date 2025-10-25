import { useQuery } from "@tanstack/react-query";
import { getBrandFilter } from "../../store/api/apiBrands";

export function useFilterBrand() {

    const {
        isLoading,
        data: brands,
        error
    } = useQuery({
        queryKey: ["brandFilter"],
        queryFn: () => getBrandFilter()
    });

    return { isLoading, brands, error };
}
