import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PaginationContext from "../../../context/PaginationContext";
import { useTablePagination } from "../../../hooks/useTablePagination";
import { deleteProduct, getProducts } from "../../../store/api/apiProducts";

export function useProduct() {
    return useContext(PaginationContext);
}

export function ProductProvider({ children }) {
    const queryClient = useQueryClient();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 10);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);
    const [categoriesFilter, setCategoriesFilter] = useState([]);
    const [categoriesFilterValue, setCategoriesFilterValue] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(true);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["products", { state, sort, search, page, limit, categoriesFilterValue }];

    const {
        isLoading,
        data: products,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getProducts({ state, sort, search, page, limit, categoriesFilterValue }),
        onSuccess: (data) => {
            queryClient.setQueryData(['products', { state, sort, search, page, limit, categoriesFilterValue }], data);
        }
    });

    const { isLoading: isDeleting, mutate: removeProduct } = useMutation({
        mutationFn: deleteProduct,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKey });
            setIsModalVisible(false);
        },
        onError: (err) => toast.error(err.message),
    });

    const value = {
        isLoading,
        isDeleting,
        products,
        state,
        setState,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        sort,
        setSort,
        removeProduct,
        categoriesFilter,
        categoriesFilterValue,
        setCategoriesFilter,
        setCategoriesFilterValue,
        isModalVisible,
        setIsModalVisible
    };

    return <PaginationContext.Provider value={value}>{children}</PaginationContext.Provider>;
}
