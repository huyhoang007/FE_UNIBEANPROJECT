import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useTablePagination } from "../../../hooks/useTablePagination";
import { getCampaignVoucherById } from "../../../store/api/apiCampaigns";

export function useFilterCampaignVoucherItem() {

    const { campaignId } = useParams();
    const { page, limit } = useTablePagination(1, 1000);
    const [sort, setSort] = useState("Id,desc");
    const { state, setState } = useState(true);

    const queryKey = ["voucherItemsFilter", campaignId];

    const {
        isLoading,
        data: vouchers,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getCampaignVoucherById(campaignId, { state, sort, page, limit })
    });

    return { isLoading, vouchers, error };
}
