import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { deleteCampaign } from "../../../store/api/apiCampaigns";

export function useDeleteCampaign() {
    const queryClient = useQueryClient();
    const [isModalVisible, setIsModalVisible] = useState(true);

    const { isLoading: isDeleting, mutate: removeCampaign } = useMutation({
        mutationFn: deleteCampaign,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["campaigns"],
            });
            setIsModalVisible(false);
        },
        onError: (err) => toast.error(err.message),
    });

    return { isDeleting, removeCampaign, isModalVisible, setIsModalVisible };
}
