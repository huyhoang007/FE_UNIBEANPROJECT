import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { getCampaignById, updateCampaignState } from "../../../store/api/apiCampaigns";

export function useCampaignDetails() {
    const { campaignId } = useParams();
    const queryClient = useQueryClient();
    const [stateId, setStateId] = useState(null);
    const [selectedStates, setSelectedStates] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const {
        isLoading,
        data: campaign,
        error
    } = useQuery({
        queryKey: ["campaign", campaignId],
        queryFn: () => getCampaignById(campaignId),
        retry: false
    });

    const { mutate: editStateCampaign, isLoading: isEditing } = useMutation({
        mutationFn: ({ campaignId, stateId, reason }) =>
            updateCampaignState(campaignId, stateId, reason),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["campaign", campaignId] });
            setIsModalVisible(false);
        },
        onError: (err) => toast.error(err.message),
    });

    return {
        isLoading, campaign, error,
        isEditing,
        editStateCampaign,
        stateId, setStateId,
        isModalVisible, setIsModalVisible,
        selectedStates, setSelectedStates
    };
}