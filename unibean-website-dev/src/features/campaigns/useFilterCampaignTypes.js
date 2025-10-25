import { useQuery } from "@tanstack/react-query";
import { getCampaignTypeFilter } from "../../store/api/apiCampaignType";

export function useFilterCampaignType() {

    const {
        isLoading,
        data: campaignTypes,
        error
    } = useQuery({
        queryKey: ["campaignTypeFilter"],
        queryFn: () => getCampaignTypeFilter()
    });

    return { isLoading, campaignTypes, error };
}
