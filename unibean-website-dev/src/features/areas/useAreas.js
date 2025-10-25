import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getAreas } from "../../store/api/apiAreas";

export function useAreas(limitParam, sortFieldParam, sortOrderParam) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 10;

  //SEARCH
  const search =
    searchParams.get("search") !== "" ? searchParams.get("search") : null;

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
    data: areas,
    error,
  } = useQuery({
    queryKey: ["areas", page, limit, sortBy, search],
    queryFn: () => getAreas({ page, limit, sortBy, search }),
  });

  // PRE-FETCHING
  const { pageCount } = areas || {};

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["areas", page + 1, limit, sortBy, search],
      queryFn: () => getAreas({ page: page + 1, limit, sortBy, search }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["areas", page - 1, limit, sortBy, search],
      queryFn: () => getAreas({ page: page - 1, limit, sortBy, search }),
    });

  return { isLoading, error, areas, currentPage: page };
}
