import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { createStaff } from "../../../store/api/apiStaffs";

export const useCreateStaff = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { mutate: createNewStaff, isLoading: isCreating } = useMutation({
        mutationFn: (staffData) =>
            createStaff(staffData, navigate),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["staffs"] });
        },
        onError: (err) => toast.error(err.message),
    });

    return { isCreating, createNewStaff };
}