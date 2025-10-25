import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { createEditProduct, getProductById } from "../../../store/api/apiProducts";

export const useUpdateProduct = () => {
    const queryClient = useQueryClient();
    const { productId } = useParams();
    const [showImages, setShowImages] = useState(true); // Trạng thái hiển thị hình ảnh
    const [productToEdit, setProductToEdit] = useState(null);

    const {
        isLoading,
        data: product,
        error
    } = useQuery({
        queryKey: ["productUpdate", productId],
        queryFn: () => getProductById(productId),
        retry: false
    });

    useEffect(() => {
        if (product) {
            setProductToEdit({
                productName: product.productName,
                price: product.price,
                weight: product.weight,
                quantity: product.quantity,
                description: product.description,
                state: product.state,
                categoryId: product.categoryId,
                productImages: product.productImages
            });
        }
    }, [product]);

    const { mutate: editProduct, isLoading: isEditing } = useMutation({
        mutationFn: ({ productData, productId }) =>
            createEditProduct(productData, productId),
        onSuccess: () => {
            setShowImages(true);
            queryClient.invalidateQueries({ queryKey: ["productUpdate", productId] });
            queryClient.invalidateQueries({ queryKey: ["product", productId] });
        },
        onError: (err) => toast.error(err.message),
    });
    return {
        isEditing, editProduct, isLoading,
        error, showImages, setShowImages,
        productToEdit, setProductToEdit
    };
}