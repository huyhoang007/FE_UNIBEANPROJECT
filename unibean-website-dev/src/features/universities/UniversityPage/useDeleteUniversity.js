import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { deleteUniversity } from "../../../store/api/apiUniversities";

export function useDeleteUniversity() {
    const queryClient = useQueryClient();
    const [isModalVisible, setIsModalVisible] = useState(true);

    const { isLoading: isDeleting, mutate: removeUniversity } = useMutation({
        mutationFn: deleteUniversity,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["universities"],
            });
            setIsModalVisible(false);
        },
        onError: (err) => toast.error(err.message),
    });

    return { isDeleting, removeUniversity, isModalVisible, setIsModalVisible };
}
