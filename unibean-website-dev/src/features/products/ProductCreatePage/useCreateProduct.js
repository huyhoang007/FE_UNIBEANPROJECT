import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { createEditProduct } from "../../../store/api/apiProducts";

export const useCreateProduct = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { mutate: createNewProduct, isLoading: isCreating } = useMutation({
        mutationFn: (productData) =>
            createEditProduct(productData, null, navigate),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
        onError: (err) => toast.error(err.message),
    });

    return { isCreating, createNewProduct };
}