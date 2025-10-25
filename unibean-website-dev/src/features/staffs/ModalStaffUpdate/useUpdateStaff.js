import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { updateStaff } from "../../../store/api/apiStaffs";

export const useUpdateStaff = () => {
    const queryClient = useQueryClient();
    const { staffId } = useParams();

    const { mutate: editStaff, isLoading: isEditing } = useMutation({
        mutationFn: ({ staffId, staffData }) =>
            updateStaff(staffId, staffData),
        onSuccess: () => {
            queryClient.invalidateQueries(["staffs"]);
            queryClient.invalidateQueries(["staff", staffId]);
            queryClient.invalidateQueries(["staffProfile"]);
        },
        onError: (err) => toast.error(err.message),
    });
    return { isEditing, editStaff };
}