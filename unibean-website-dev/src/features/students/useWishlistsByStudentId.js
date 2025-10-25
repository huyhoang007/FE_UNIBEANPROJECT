import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useSearchParams } from "react-router-dom";
import { getWishlistsByStudentId } from "../../store/api/apiStudents";

export function useWishlistsByStudentId(
  limitParam,
  sortFieldParam,
  sortOrderParam
) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 10;

  const { studentId } = useParams();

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
    data: wishlistsByStudentId,
    error,
  } = useQuery({
    queryKey: ["wishlistsByStudentId", page, limit, sortBy, search, state],
    queryFn: () =>
      getWishlistsByStudentId(studentId, {
        page,
        limit,
        sortBy,
        search,
        state,
      }),
  });

  // PRE-FETCHING
  const { pageCount } = wishlistsByStudentId || {};

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: [
        "wishlistsByStudentId",
        page + 1,
        limit,
        sortBy,
        search,
        state,
      ],
      queryFn: () =>
        getWishlistsByStudentId(studentId, {
          page: page + 1,
          limit,
          sortBy,
          search,
          state,
        }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: [
        "wishlistsByStudentId",
        page - 1,
        limit,
        sortBy,
        search,
        state,
      ],
      queryFn: () =>
        getWishlistsByStudentId(studentId, {
          page: page - 1,
          limit,
          sortBy,
          search,
          state,
        }),
    });

  return { isLoading, error, wishlistsByStudentId, currentPage: page };
}
