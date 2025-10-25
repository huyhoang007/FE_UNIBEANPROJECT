import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTablePagination } from "../../../hooks/useTablePagination";
import PaginationContext from "../../../context/PaginationContext";
import { getUniversities } from "../../../store/api/apiUniversities";

export function useUniversities() {
    return useContext(PaginationContext);
}

export function UniversityProvider({ children }) {
    const queryClient = useQueryClient();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 10);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["universities", { page, limit, sort, search, state }];

    const {
        isLoading,
        data: universities,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getUniversities({ page, limit, sortBy: sort, search, state }),
        onSuccess: (data) => {
            queryClient.setQueryData(['universities', { page, limit, sort, search, state }], data);
        }
    });

    const value = {
        isLoading,
        universities,
        state,
        setState,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        sort,
        setSort
    };

    return <PaginationContext.Provider value={value}>{children}</PaginationContext.Provider>;
}
