import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PaginationContext from "../../../context/PaginationContext";
import { useTablePagination } from "../../../hooks/useTablePagination";
import storageService from "../../../services/storageService";
import { getOrders } from "../../../store/api/apiOrders";
import { getStaffById } from "../../../store/api/apiStaffs";

export function useOrder() {
    return useContext(PaginationContext);
}

export function OrderProvider({ children }) {
    const queryClient = useQueryClient();
    const role = storageService.getRoleLogin();
    const staffId = storageService.getLoginId();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 10);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);
    const [stationsFilter, setStationsFilter] = useState([]);
    const [stationsFilterValue, setStationsFilterValue] = useState(null);
    const [statesFilter, setStatesFilter] = useState([]);
    const [statesFilterValue, setStatesFilterValue] = useState(undefined);

    useEffect(() => {
        const fetchDataStaff = async () => {
            if (role === "Staff") {
                const staffData = await getStaffById(staffId);
                setStationsFilterValue(staffData.stationId);
            }
        };

        fetchDataStaff();
    }, []);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["orders", {
        state, sort, search, page, limit,
        stationsFilterValue, statesFilterValue
    }];

    const {
        isLoading,
        data: orders,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getOrders({
            state, sort, search, page, limit,
            stationsFilterValue, statesFilterValue
        }),
        onSuccess: (data) => {
            queryClient.setQueryData(['orders', {
                state, sort, search, page, limit,
                stationsFilterValue, statesFilterValue
            }], data);
        }
    });


    const value = {
        isLoading,
        orders,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        sort,
        setSort,
        stationsFilter,
        stationsFilterValue,
        setStationsFilter,
        setStationsFilterValue,
        statesFilter,
        statesFilterValue,
        setStatesFilter,
        setStatesFilterValue
    };

    return <PaginationContext.Provider value={value}>{children}</PaginationContext.Provider>;
}
