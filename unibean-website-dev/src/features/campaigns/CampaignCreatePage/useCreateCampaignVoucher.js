import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import storageService from "../../../services/storageService";
import { getVoucherFilter } from "../../../store/api/apiVouchers";

export function useCreateCampaignVoucher() {
    const brandId = storageService.getLoginId();
    const [brandsFilterValue, setBrandsFilterValue] = useState(brandId);

    const {
        isLoading,
        data: campaignVouchers,
        error
    } = useQuery({
        queryKey: ["campaignVouchersCreate"],
        queryFn: () => getVoucherFilter({ brandsFilterValue })
    });

    return { isLoading, campaignVouchers, error };
}
