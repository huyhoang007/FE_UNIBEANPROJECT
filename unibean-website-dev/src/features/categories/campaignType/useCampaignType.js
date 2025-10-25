import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getCampaignTypeById } from "../../../store/api/apiCampaignType";

export function useCampaignType() {
  const { campaignTypeId } = useParams();
  const {
    isLoading,
    data: campaignType,
    error,
  } = useQuery({
    queryKey: ["campaignType"],
    queryFn: () => getCampaignTypeById(campaignTypeId),
    retry: false,
  });

  return { isLoading, error, campaignType };
}
