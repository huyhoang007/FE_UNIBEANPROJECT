import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getBrands } from "../../store/api/apiBrands";

export function useBrands(limitParam, sortFieldParam, sortOrderParam) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 10;
  const navigate = useNavigate();

  //SEARCH
  const search =
    searchParams.get("search") !== "" ? searchParams.get("search") : null;

  //STATE
  const state =
    searchParams.get("state") !== "" ? searchParams.get("state") : null;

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
    data: brands,
    error,
  } = useQuery({
    queryKey: ["brands", page, limit, sortBy, search, state],
    queryFn: () => getBrands({ page, limit, sortBy, search, state }),
  });

  // PRE-FETCHING
  const { pageCount } = brands || {};
  useEffect(() => {
    navigate("/brands", { replace: true });
  }, [navigate]);

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["brands", page + 1, limit, sortBy, search, state],
      queryFn: () =>
        getBrands({ page: page + 1, limit, sortBy, search, state }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["brands", page - 1, limit, sortBy, search, state],
      queryFn: () =>
        getBrands({ page: page - 1, limit, sortBy, search, state }),
    });

  return { isLoading, error, brands, currentPage: page };
}
