import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { deleteCampus } from "../../../../../store/api/apiCampuses";

export function useDeleteCampus() {
    const queryClient = useQueryClient();
    const { universityId } = useParams();
    const [isModalVisible, setIsModalVisible] = useState(true);

    const { isLoading: isDeleting, mutate: removeCampus } = useMutation({
        mutationFn: deleteCampus,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["universityCampuses"],
            });
            queryClient.invalidateQueries({
                queryKey: ["university", universityId],
            });
            setIsModalVisible(false);
        },
        onError: (err) => toast.error(err.message),
    });

    return { isDeleting, removeCampus, isModalVisible, setIsModalVisible };
}
