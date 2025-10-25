import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditUniversity } from "../../../store/api/apiUniversities";

export function useCreateUniversity() {
    const queryClient = useQueryClient();

    const { mutate: createUniversity, isLoading: isCreating } = useMutation({
        mutationFn: createEditUniversity,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["universities"] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isCreating, createUniversity };
}
