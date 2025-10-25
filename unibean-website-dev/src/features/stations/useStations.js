import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getStations } from "../../store/api/apiStations";

export function useStations(limitParam, sortFieldParam, sortOrderParam) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 10;

  //SEARCH
  const search =
    searchParams.get("search") !== "" ? searchParams.get("search") : null;

  //STATE
  const stateIds =
    searchParams.get("stateIds") !== "" ? searchParams.get("stateIds") : null;

  //SORT
  const sortByRaw = searchParams.get("sortBy") || "Id-desc";
  const [field, direction] = sortByRaw.split("-");
  const sortField = sortFieldParam || field;
  const sortOrder = sortOrderParam || direction;
  const sortBy = `${sortField},${sortOrder}`;

  // PAGINATION;
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));

  const {
    isLoading,
    data: stations,
    error,
  } = useQuery({
    queryKey: ["stations", page, limit, sortBy, search, stateIds],
    queryFn: () => getStations({ page, limit, sortBy, search, stateIds }),
  });

  // PRE-FETCHING
  const { pageCount } = stations || {};

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["stations", page + 1, limit, sortBy, search, stateIds],
      queryFn: () =>
        getStations({ page: page + 1, limit, sortBy, search, stateIds }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["stations", page - 1, limit, sortBy, search, stateIds],
      queryFn: () =>
        getStations({ page: page - 1, limit, sortBy, search, stateIds }),
    });

  return { isLoading, error, stations, currentPage: page };
}
