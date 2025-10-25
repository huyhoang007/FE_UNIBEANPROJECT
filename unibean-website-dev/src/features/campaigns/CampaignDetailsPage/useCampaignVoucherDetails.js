import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { getCampaignVoucherDetailsById } from "../../../store/api/apiCampaigns";

export function useCampaignVoucherDetails() {
  const queryClient = useQueryClient();
  const { campaignId } = useParams();
  const [voucherId, setVoucherId] = useState(null);

  const {
    isLoading,
    data: campaignVoucher,
    error
  } = useQuery({
    queryKey: ["campaignVoucher", { campaignId, voucherId }],
    queryFn: () => {
      if (voucherId !== null) {
        return getCampaignVoucherDetailsById(campaignId, voucherId);
      }
      return null; // Trả về null nếu voucherId là null
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['campaignVoucher', { campaignId, voucherId }], data);
    },
    retry: false
  });

  return { isLoading, campaignVoucher, error, voucherId, setVoucherId };
}