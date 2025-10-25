import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { createStore } from "../../../store/api/apiStores";

export const useCreateStore = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { mutate: createNewStore, isLoading: isCreating } = useMutation({
        mutationFn: (storeData) =>
            createStore(storeData, navigate),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["stores"] });
        },
        onError: (err) => toast.error(err.message),
    });

    return { isCreating, createNewStore };
}