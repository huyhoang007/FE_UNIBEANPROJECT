import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PaginationContext from "../../../context/PaginationContext";
import { useTablePagination } from "../../../hooks/useTablePagination";
import { getActivities } from "../../../store/api/apiActivities";

export function useActivity() {
    return useContext(PaginationContext);
}

export function ActivityProvider({ children }) {
    const queryClient = useQueryClient();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 10);
    const [state, setState] = useState(null);
    const [sort, setSort] = useState("Id,desc");
    const [typeFilter, setTypeFilter] = useState([]);
    const [typeFilterValue, setTypeFilterValue] = useState(undefined);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    //Filter by voucherIds
    const voucherIds =
        searchParams.get("voucherIds") !== ""
            ? searchParams.get("voucherIds")?.split(",")
            : null;

    //Filter by storeIds
    const storeIds =
        searchParams.get("storeIds") !== ""
            ? searchParams.get("storeIds")?.split(",")
            : null;

    const queryKey = ["activities", {
        state, sort, search, page, limit,
        voucherIds, storeIds, typeFilterValue
    }];

    const {
        isLoading,
        data: activities,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getActivities({
            state, sort, search, page, limit,
            voucherIds, storeIds, typeFilterValue
        }),
        onSuccess: (data) => {
            queryClient.setQueryData(['activities', {
                state, sort, search, page, limit,
                voucherIds, storeIds, typeFilterValue
            }], data);
        }
    });


    const value = {
        isLoading,
        activities,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        sort,
        setSort,
        typeFilter,
        typeFilterValue,
        setTypeFilter,
        setTypeFilterValue
    };

    return <PaginationContext.Provider value={value}>{children}</PaginationContext.Provider>;
}
