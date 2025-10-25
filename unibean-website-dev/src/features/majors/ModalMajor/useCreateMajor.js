import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditMajor } from "../../../store/api/apiMajors";

export function useCreateMajor() {
    const queryClient = useQueryClient();

    const { mutate: createMajor, isLoading: isCreating } = useMutation({
        mutationFn: createEditMajor,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["majors"] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isCreating, createMajor };
}
