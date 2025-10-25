import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getStates } from "../../store/api/apiStates";

export function useStates(limitParam) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 10;

  //SEARCH
  const search =
    searchParams.get("search") !== "" ? searchParams.get("search") : null;

  //SORT
  const sortByRaw = searchParams.get("sortBy") || "Id-desc";
  const [field, direction] = sortByRaw.split("-");
  const sortBy = `${field},${direction}`;

  // PAGINATION;
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));

  const {
    isLoading,
    data: states,
    error,
  } = useQuery({
    queryKey: ["states", page, limit, sortBy, search],
    queryFn: () => getStates({ page, limit, sortBy, search }),
  });

  // PRE-FETCHING
  const { pageCount } = states || {};

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["states", page + 1, limit, sortBy, search],
      queryFn: () => getStates({ page: page + 1, limit, sortBy, search }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["states", page - 1, limit, sortBy, search],
      queryFn: () => getStates({ page: page - 1, limit, sortBy, search }),
    });

  return { isLoading, error, states };
}
