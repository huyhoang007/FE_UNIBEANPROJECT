import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { deleteMajor } from "../../../store/api/apiMajors";

export function useDeleteMajor() {
    const queryClient = useQueryClient();
    const [isModalVisible, setIsModalVisible] = useState(true);

    const { isLoading: isDeleting, mutate: removeMajor } = useMutation({
        mutationFn: deleteMajor,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["majors"],
            });
            setIsModalVisible(false);
        },
        onError: (err) => toast.error(err.message),
    });

    return { isDeleting, removeMajor, isModalVisible, setIsModalVisible };
}
