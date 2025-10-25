import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getProductById } from "../../../store/api/apiProducts";

export function useProductDetails() {
    const { productId } = useParams();

    const {
        isLoading,
        data: product,
        error
    } = useQuery({
        queryKey: ["product", productId],
        queryFn: () => getProductById(productId),
        retry: false
    });

    return { isLoading, product, error };
}