import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PaginationContext from "../../../context/PaginationContext";
import { useTablePagination } from "../../../hooks/useTablePagination";
import { getMajors } from "../../../store/api/apiMajors";

export function useMajors() {
    return useContext(PaginationContext);
}

export function MajorProvider({ children }) {
    const queryClient = useQueryClient();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 10);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["majors", { page, limit, sort, search, state }];

    const {
        isLoading,
        data: majors,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getMajors({ page, limit, sortBy: sort, search, state }),
        onSuccess: (data) => {
            queryClient.setQueryData(['majors', { page, limit, sort, search, state }], data);
        }
    });

    const value = {
        isLoading,
        majors,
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
