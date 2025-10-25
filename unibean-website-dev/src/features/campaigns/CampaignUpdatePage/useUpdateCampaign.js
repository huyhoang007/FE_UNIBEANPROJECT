import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { updateCampaign } from "../../../store/api/apiCampaigns";

export const useUpdateCampaign = () => {
    const queryClient = useQueryClient();
    const { campaignId } = useParams();

    const { mutate: editCampaign, isLoading: isEditing } = useMutation({
        mutationFn: ({ campaignData, campaignId }) =>
            updateCampaign(campaignData, campaignId),
        onSuccess: () => {
            queryClient.invalidateQueries(["campaigns"]);
            queryClient.invalidateQueries({ queryKey: ["campaigns", campaignId] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isEditing, editCampaign };
}