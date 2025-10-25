import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useSearchParams } from "react-router-dom";
import { getChallengesByStudentId } from "../../store/api/apiStudents";

export function useChallengesByStudentId(
  limitParam,
  sortFieldParam,
  sortOrderParam
) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 5;

  const { studentId } = useParams();

  //SEARCH
  const search =
    searchParams.get("search") !== "" ? searchParams.get("search") : null;

  //STATE
  const state =
    searchParams.get("state") !== "" ? searchParams.get("state") : null;

  //COMPLETE
  const isCompleted =
    searchParams.get("isCompleted") !== ""
      ? searchParams.get("isCompleted")
      : null;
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
    data: challengesByStudentId,
    error,
  } = useQuery({
    queryKey: [
      "challengesByStudentId",
      page,
      limit,
      sortBy,
      search,
      state,
      isCompleted,
    ],
    queryFn: () =>
      getChallengesByStudentId(studentId, {
        page,
        limit,
        sortBy,
        search,
        state,
        isCompleted,
      }),
  });

  // PRE-FETCHING
  const { pageCount } = challengesByStudentId || {};

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: [
        "challengesByStudentId",
        page + 1,
        limit,
        sortBy,
        search,
        state,
        isCompleted,
      ],
      queryFn: () =>
        getChallengesByStudentId(studentId, {
          page: page + 1,
          limit,
          sortBy,
          search,
          state,
          isCompleted,
        }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: [
        "challengesByStudentId",
        page - 1,
        limit,
        sortBy,
        search,
        state,
        isCompleted,
      ],
      queryFn: () =>
        getChallengesByStudentId(studentId, {
          page: page - 1,
          limit,
          sortBy,
          search,
          state,
          isCompleted,
        }),
    });

  return { isLoading, error, challengesByStudentId, currentPage: page };
}
