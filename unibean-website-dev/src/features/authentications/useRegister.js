import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { register } from "../../store/api/apiAuthentication";

export const useRegister = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { mutate: registerBrand, isLoading: isRegistering } = useMutation({
        mutationFn: (newBrand) =>
            register(newBrand, navigate),
        onSuccess: () => {
            queryClient.invalidateQueries(["brands"]);

        },
        onError: (err) => toast.error(err.message),
    });
    return { isRegistering, registerBrand };
}