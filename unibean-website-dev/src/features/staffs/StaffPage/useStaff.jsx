import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";
import PaginationContext from "../../../context/PaginationContext";
import { useTablePagination } from "../../../hooks/useTablePagination";
import { deleteStaff, getStaffs } from "../../../store/api/apiStaffs";

export function useStaff() {
    return useContext(PaginationContext);
}

export function StaffProvider({ children }) {
    const queryClient = useQueryClient();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 10);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);
    const [stationsFilter, setStationsFilter] = useState([]);
    const [stationsFilterValue, setStationsFilterValue] = useState(null);
    const [isModalVisible, setIsModalVisible] = useState(true);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["staffs", { state, sort, search, page, limit, stationsFilterValue }];

    const {
        isLoading,
        data: staffs,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getStaffs({ state, sort, search, page, limit, stationsFilterValue }),
        onSuccess: (data) => {
            queryClient.setQueryData(['staffs', { state, sort, search, page, limit, stationsFilterValue }], data);
        }
    });

    const { isLoading: isDeleting, mutate: removeStaff } = useMutation({
        mutationFn: deleteStaff,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKey });
            setIsModalVisible(false);
        },
        onError: (err) => toast.error(err.message),
    });

    const value = {
        isLoading,
        isDeleting,
        staffs,
        page,
        limit,
        state,
        setState,
        handlePageChange,
        handleLimitChange,
        sort,
        setSort,
        removeStaff,
        stationsFilter,
        stationsFilterValue,
        setStationsFilter,
        setStationsFilterValue,
        isModalVisible,
        setIsModalVisible
    };

    return <PaginationContext.Provider value={value}>{children}</PaginationContext.Provider>;
}
