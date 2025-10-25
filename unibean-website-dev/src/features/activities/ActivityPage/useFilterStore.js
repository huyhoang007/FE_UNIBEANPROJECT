import { useQuery } from "@tanstack/react-query";
import { getStoreFilter } from "../../../store/api/apiStores";
import { useState } from "react";

export function useFilterStore() {
    const [brandsFilterValue, setBrandsFilterValue] = useState(null);
    const {
        isLoading,
        data: stores,
        error
    } = useQuery({
        queryKey: ["storeFilter"],
        queryFn: () => getStoreFilter({brandsFilterValue})
    });

    return { isLoading, stores, error };
}
