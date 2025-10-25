import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getVoucherType } from "../../../store/api/apiVoucherType";

export function useVouchersType(limitParam, sortFieldParam, sortOrderParam) {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const limit = limitParam || 10;

  //SEARCH
  const search =
    searchParams.get("searchVoucherType") !== ""
      ? searchParams.get("searchVoucherType")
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
    data: vouchersType,
    error,
  } = useQuery({
    queryKey: ["vouchersType", page, limit, sortBy, search],
    queryFn: () => getVoucherType({ page, limit, sortBy, search }),
  });

  // PRE-FETCHING
  const { pageCount } = vouchersType || {};

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["vouchersType", page + 1, limit, sortBy, search],
      queryFn: () => getVoucherType({ page: page + 1, limit, sortBy, search }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["vouchersType", page - 1, limit, sortBy, search],
      queryFn: () => getVoucherType({ page: page - 1, limit, sortBy, search }),
    });

  return { isLoading, error, vouchersType, currentPage: page };
}
