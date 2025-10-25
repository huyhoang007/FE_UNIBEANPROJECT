import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createCampaign } from "../../../store/api/apiCampaigns";
import { useNavigate } from "react-router-dom";

export function useCreateCampaign() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { mutate: createNewCampaign, isLoading: isCreating } = useMutation({
        mutationFn: (campaignData) =>
            createCampaign(campaignData, navigate),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["campaigns"] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isCreating, createNewCampaign };
}
