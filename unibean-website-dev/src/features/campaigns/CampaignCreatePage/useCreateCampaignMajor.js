import { useQuery } from "@tanstack/react-query";
import { getMajorsFilter } from "../../../store/api/apiMajors";

export function useCreateCampaignMajor() {

    const {
        isLoading,
        data: campaignMajors,
        error
    } = useQuery({
        queryKey: ["campaignMajorsCreate"],
        queryFn: () => getMajorsFilter()
    });

    return { isLoading, campaignMajors, error };
}
