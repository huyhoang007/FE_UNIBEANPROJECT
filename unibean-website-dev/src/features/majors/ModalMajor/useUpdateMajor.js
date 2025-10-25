import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { createEditMajor } from "../../../store/api/apiMajors";

export const useUpdateMajor = () => {
    const queryClient = useQueryClient();
    const { majorId } = useParams();

    const { mutate: editMajor, isLoading: isEditing } = useMutation({
        mutationFn: ({ majorData, majorId  }) =>
            createEditMajor(majorData, majorId),
        onSuccess: () => {
            queryClient.invalidateQueries(["majors"]);
            queryClient.invalidateQueries({ queryKey: ["major", majorId] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isEditing, editMajor };
}