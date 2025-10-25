import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { createEditUniversity } from "../../../store/api/apiUniversities";

export const useUpdateUniversity = () => {
    const queryClient = useQueryClient();
    const { universityId } = useParams();

    const { mutate: editUniversity, isLoading: isEditing } = useMutation({
        mutationFn: ({ universityData, universityId  }) =>
            createEditUniversity(universityData, universityId),
        onSuccess: () => {
            queryClient.invalidateQueries(["universities"]);
            queryClient.invalidateQueries({ queryKey: ["university", universityId] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isEditing, editUniversity };
}