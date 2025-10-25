import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getCategories } from "../../../store/api/apiCategories";

export function useCategories(limitParam, sortFieldParam, sortOrderParam) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 10;

  //SEARCH
  const search =
    searchParams.get("searchCategory") !== ""
      ? searchParams.get("searchCategory")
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
    data: categories,
    error,
  } = useQuery({
    queryKey: ["categories", page, limit, sortBy, search],
    queryFn: () => getCategories({ page, limit, sortBy, search }),
  });

  // PRE-FETCHING
  const { pageCount } = categories || {};

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["categories", page + 1, limit, sortBy, search],
      queryFn: () => getCategories({ page: page + 1, limit, sortBy, search }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["categories", page - 1, limit, sortBy, search],
      queryFn: () => getCategories({ page: page - 1, limit, sortBy, search }),
    });

  return { isLoading, error, categories, currentPage: page };
}
