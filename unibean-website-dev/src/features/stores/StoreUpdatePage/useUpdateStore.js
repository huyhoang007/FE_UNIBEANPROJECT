import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { updateStore } from "../../../store/api/apiStores";

export const useUpdateStore = () => {
    const queryClient = useQueryClient();
    const { storeId } = useParams();

    const { mutate: editStore, isLoading: isEditing } = useMutation({
        mutationFn: ({ storeData }) =>
            updateStore(storeData, storeId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["store", storeId] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isEditing, editStore };
}