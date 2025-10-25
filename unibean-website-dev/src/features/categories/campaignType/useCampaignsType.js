import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getCampaignTypes } from "../../../store/api/apiCampaignType";

export function useCampaignsType(limitParam, sortFieldParam, sortOrderParam) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 10;

  //SEARCH
  const search =
    searchParams.get("searchCampaignType") !== ""
      ? searchParams.get("searchCampaignType")
      : null;

  //PAGE
  const page = searchParams.get("page") ? Number(searchParams.get("page")) : 1;

  // SORT
  const sortByRaw = searchParams.get("sortBy") || "Id-desc";
  const [field, direction] = sortByRaw.split("-");
  const sortField = sortFieldParam || field;
  const sortOrder = sortOrderParam || direction;
  const sortBy = `${sortField},${sortOrder}`;

  const {
    isLoading,
    data: campaignsType,
    error,
  } = useQuery({
    queryKey: ["campaignsType", page, limit, sortBy, search],
    queryFn: () => getCampaignTypes({ page, limit, sortBy, search }),
  });

  // PRE-FETCHING
  const { pageCount } = campaignsType || {};

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["campaignsType", page + 1, limit, sortBy, search],
      queryFn: () =>
        getCampaignTypes({ page: page + 1, limit, sortBy, search }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["campaignsType", page - 1, limit, sortBy, search],
      queryFn: () =>
        getCampaignTypes({ page: page - 1, limit, sortBy, search }),
    });

  return { isLoading, error, campaignsType, currentPage: page };
}
