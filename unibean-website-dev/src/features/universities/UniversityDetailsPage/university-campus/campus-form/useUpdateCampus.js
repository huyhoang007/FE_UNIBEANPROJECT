import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { createEditCampus } from "../../../../../store/api/apiCampuses";

export const useUpdateCampus = () => {
    const queryClient = useQueryClient();
    const { universityId } = useParams();

    const { mutate: editCampus, isLoading: isEditing } = useMutation({
        mutationFn: ({ campusData, campusId }) =>
            createEditCampus(campusData, campusId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["universityCampuses", universityId] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isEditing, editCampus };
}