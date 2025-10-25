import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useTablePagination } from "../../../hooks/useTablePagination";
import { getAdmins } from "../../../store/api/apiAdmins";

export function useAdmin() {
    const queryClient = useQueryClient();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 5);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["admins", { state, sort, search, page, limit }];

    const {
        isLoading,
        data: admins,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getAdmins({ state, sort, search, page, limit }),
        onSuccess: (data) => {
            queryClient.setQueryData(["admins", { state, sort, search, page, limit }], data);
        }
    });

    const value = {
        isLoading,
        admins,
        state,
        setState,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        sort,
        setSort
    };

    return value;
}
