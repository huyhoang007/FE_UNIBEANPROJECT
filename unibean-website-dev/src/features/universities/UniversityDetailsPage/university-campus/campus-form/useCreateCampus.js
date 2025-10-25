import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { createEditCampus } from "../../../../../store/api/apiCampuses";

export function useCreateCampus() {
    const queryClient = useQueryClient();
    const { universityId } = useParams();
    const navigate = useNavigate();

    const { mutate: createCampus, isLoading: isCreating } = useMutation({
        mutationFn: (campusData) =>
        createEditCampus(campusData, null, navigate, universityId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["universityCampus", universityId] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isCreating, createCampus };
}
