import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import PaginationContext from "../../../context/PaginationContext";
import { useTablePagination } from "../../../hooks/useTablePagination";
import { getCampaignMajorById } from "../../../store/api/apiCampaigns";

export function useCampaignMajor() {
    return useContext(PaginationContext);
}

export function CampaignMajorProvider({ children }) {
    const queryClient = useQueryClient();
    const { campaignId } = useParams();
    const [searchParams] = useSearchParams();
    const { page, limit, handlePageChange, handleLimitChange } = useTablePagination(1, 5);
    const [sort, setSort] = useState("Id,desc");
    const [state, setState] = useState(null);

    //SEARCH
    const search =
        searchParams.get("search") !== "" ? searchParams.get("search") : null;

    const queryKey = ["campaignMajors", { campaignId, state, sort, search, page, limit }];

    const {
        isLoading,
        data: campaignMajors,
        error
    } = useQuery({
        queryKey: queryKey,
        queryFn: () => getCampaignMajorById(campaignId, { state, sort, search, page, limit }),
        onSuccess: (data) => {
            queryClient.setQueryData(['campaignMajors', { campaignId, state, sort, search, page, limit }], data);
        }
    });

    const value = {
        isLoading,
        campaignMajors,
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
