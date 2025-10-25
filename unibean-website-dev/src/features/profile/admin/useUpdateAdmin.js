import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import storageService from "../../../services/storageService";
import { updateAdmin } from "../../../store/api/apiAdmins";

export const useUpdateAdmin = () => {
    const queryClient = useQueryClient();
    const adminId = storageService.getLoginId();

    const { mutate: editAdmin, isLoading: isEditing } = useMutation({
        mutationFn: ({ adminData }) =>
            updateAdmin(adminData, adminId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admins"] });
            queryClient.invalidateQueries({ queryKey: ["admin", adminId] });
        },
        onError: (err) => toast.error(err.message),
    });
    return { isEditing, editAdmin };
}