import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createRequestByAdminId } from "../../../store/api/apiRequests";

export const useCreateRequest = () => {
    const queryClient = useQueryClient();

    const { mutate: createRequest, isLoading: isCreating } = useMutation({
        mutationFn: ({ adminId, newRequestData }) =>
            createRequestByAdminId(adminId, newRequestData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["requests"] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isCreating, createRequest };
}