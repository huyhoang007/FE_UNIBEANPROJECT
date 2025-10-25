import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import PaginationContext from "../../../../../context/PaginationContext";
import { useTablePagination } from "../../../../../hooks/useTablePagination";
import { getCampusUniversityById } from "../../../../../store/api/apiCampuses";

export function useUniversityCampus() {
    return useContext(PaginationContext);
}

export function UniversityCampusProvider({ children }) {
    const queryClient = useQueryClient();
    const { universityId } = useParams();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 5);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);
    const [universitiesFilter, setUniversitiesFilter] = useState([]);
    const [universitiesFilterValue, setUniversitiesFilterValue] = useState(universityId);
    const [areasFilter, setAreasFilter] = useState([]);
    const [areasFilterValue, setAreasFilterValue] = useState(null);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["universityCampuses", { universityId, state, sort, search, page, limit, universitiesFilterValue, areasFilterValue }];

    const {
        isLoading,
        data: universityCampuses,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getCampusUniversityById(
            { state, sort, search, page, limit, universitiesFilterValue, areasFilterValue }),
        onSuccess: (data) => {
            queryClient.setQueryData(['universityCampuses',
                { universityId, state, sort, search, page, limit, universitiesFilterValue, areasFilterValue }], data);
        }
    });

    const value = {
        isLoading,
        universityCampuses,
        state,
        setState,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        sort,
        setSort,
        universitiesFilter,
        universitiesFilterValue,
        setUniversitiesFilter,
        setUniversitiesFilterValue,
        areasFilter,
        areasFilterValue,
        setAreasFilter,
        setAreasFilterValue
    };

    return <PaginationContext.Provider value={value}>{children}</PaginationContext.Provider>;
}
