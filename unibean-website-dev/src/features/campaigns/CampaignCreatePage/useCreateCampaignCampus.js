import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { getCampaignCampusFilter } from "../../../store/api/apiCampuses";

export function useCreateCampaignCampus() {
    const queryClient = useQueryClient();
    const [areasFilterValue, setAreasFilterValue] = useState([]);

    const {
        isLoading,
        data: campaignCampuses,
        error
    } = useQuery({
        queryKey: ["campaignCampusesCreate", { areasFilterValue }],
        queryFn: () => getCampaignCampusFilter({ areasFilterValue }),
        onSuccess: (data) => {
            queryClient.setQueryData(['campaignCampusesCreate', { areasFilterValue }], data);
        },
        retry: false
    });

    return { isLoading, campaignCampuses, areasFilterValue, setAreasFilterValue };
}
