import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getStoreById } from "../../../store/api/apiStores";

export function useStoreDetails() {
    const { storeId } = useParams();
    const {
        isLoading,
        data: store,
        error,
    } = useQuery({
        queryKey: ["store", storeId],
        queryFn: () => getStoreById(storeId),
        retry: false,
    });

    return { isLoading, error, store };
}
