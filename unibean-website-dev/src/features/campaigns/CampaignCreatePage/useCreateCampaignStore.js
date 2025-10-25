import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import storageService from "../../../services/storageService";
import { getStoreFilter } from "../../../store/api/apiStores";

export function useCreateCampaignStore() {
    const brandId = storageService.getLoginId();
    const [brandsFilterValue, setBrandsFilterValue] = useState(brandId);

    const {
        isLoading,
        data: campaignStores,
        error
    } = useQuery({
        queryKey: ["campaignStoresCreate"],
        queryFn: () => getStoreFilter({ brandsFilterValue })
    });

    return { isLoading, campaignStores, error };
}
