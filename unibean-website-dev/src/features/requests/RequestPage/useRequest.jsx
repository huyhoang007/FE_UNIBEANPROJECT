import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PaginationContext from "../../../context/PaginationContext";
import { useTablePagination } from "../../../hooks/useTablePagination";
import { getRequests } from "../../../store/api/apiRequests";

export function useRequest() {
    return useContext(PaginationContext);
}

export function RequestProvider({ children }) {
    const queryClient = useQueryClient();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 10);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);
    const [brandsFilter, setBrandsFilter] = useState([]);
    const [brandsFilterValue, setBrandsFilterValue] = useState(null);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["requests", { state, sort, search, page, limit, brandsFilterValue }];

    const {
        isLoading,
        data: requests,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getRequests({ state, sort, search, page, limit, brandsFilterValue }),
        onSuccess: (data) => {
            queryClient.setQueryData(['requests', { state, sort, search, page, limit, brandsFilterValue }], data);
        }
    });

    const value = {
        isLoading,
        requests,
        state,
        setState,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        sort,
        setSort,
        brandsFilter,
        brandsFilterValue,
        setBrandsFilter,
        setBrandsFilterValue
    };

    return <PaginationContext.Provider value={value}>{children}</PaginationContext.Provider>;
}
