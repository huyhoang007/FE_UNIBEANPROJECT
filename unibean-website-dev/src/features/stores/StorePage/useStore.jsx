import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PaginationContext from "../../../context/PaginationContext";
import { useTablePagination } from "../../../hooks/useTablePagination";
import storageService from "../../../services/storageService";
import { deleteStore, getStores } from "../../../store/api/apiStores";

export function useStore() {
    return useContext(PaginationContext);
}

export function StoreProvider({ children }) {
    const queryClient = useQueryClient();
    const brandId = storageService.getLoginId();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 10);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);
    const [areasFilter, setAreasFilter] = useState([]);
    const [areasFilterValue, setAreasFilterValue] = useState(null);
    const [brandFilterValue, setBrandilterValue] = useState(brandId);
    const [isModalVisible, setIsModalVisible] = useState(true);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["stores", { state, sort, search, page, limit, brandFilterValue, areasFilterValue }];

    const {
        isLoading,
        data: stores,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getStores({ state, sort, search, page, limit, brandFilterValue, areasFilterValue }),
        onSuccess: (data) => {
            queryClient.setQueryData(["stores", { state, sort, search, page, limit, brandFilterValue, areasFilterValue }], data);
        }
    });

    const { isLoading: isDeleting, mutate: removeStore } = useMutation({
        mutationFn: deleteStore,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKey });
            setIsModalVisible(false);
        },
        onError: (err) => toast.error(err.message),
    });

    const value = {
        isLoading,
        isDeleting,
        stores,
        state,
        setState,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        sort,
        setSort,
        removeStore,
        areasFilter,
        areasFilterValue,
        setAreasFilter,
        setAreasFilterValue,
        isModalVisible,
        setIsModalVisible
    };

    return <PaginationContext.Provider value={value}>{children}</PaginationContext.Provider>;
}
