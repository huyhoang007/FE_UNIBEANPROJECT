import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getStudents } from "../../store/api/apiStudents";

export function useStudents(limitParam, sortFieldParam, sortOrderParam) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 10;

  //SEARCH
  const search =
    searchParams.get("search") !== "" ? searchParams.get("search") : null;

  const stateIds =
    searchParams.get("stateIds") !== "" ? searchParams.get("stateIds") : null;

  //majorIds
  const majorIds =
    searchParams.get("majors") !== ""
      ? searchParams.get("majors")?.split(",")
      : null;

  //campusIds
  const campusIds =
    searchParams.get("campuses") !== ""
      ? searchParams.get("campuses")?.split(",")
      : null;

  //universityIds
  const universityIds =
    searchParams.get("universities") !== ""
      ? searchParams.get("universities")?.split(",")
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
    data: students,
    error,
  } = useQuery({
    queryKey: [
      "students",
      page,
      limit,
      sortBy,
      search,
      stateIds,
      majorIds,
      campusIds,
      universityIds,
    ],
    queryFn: () =>
      getStudents({
        page,
        limit,
        sortBy,
        search,
        stateIds,
        majorIds,
        campusIds,
        universityIds,
      }),
  });

  // PRE-FETCHING
  const { pageCount } = students || {};

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: [
        "students",
        page + 1,
        limit,
        sortBy,
        search,
        stateIds,
        majorIds,
        campusIds,
        universityIds,
      ],
      queryFn: () =>
        getStudents({
          page: page + 1,
          limit,
          sortBy,
          search,
          stateIds,
          majorIds,
          campusIds,
          universityIds,
        }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: [
        "students",
        page - 1,
        limit,
        sortBy,
        search,
        stateIds,
        majorIds,
        campusIds,
        universityIds,
      ],
      queryFn: () =>
        getStudents({
          page: page - 1,
          limit,
          sortBy,
          search,
          stateIds,
          majorIds,
          campusIds,
          universityIds,
        }),
    });

  return { isLoading, error, students, currentPage: page };
}
