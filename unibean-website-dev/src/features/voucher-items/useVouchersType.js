import { useQuery } from "@tanstack/react-query";
import { getVouchersTypeFilter } from "../../store/api/apiVoucherType";

export function useVouchersType() {
  const {
    isLoading,
    data: vouchersType,
    error,
  } = useQuery({
    queryKey: ["vouchersType"],
    queryFn: () => getVouchersTypeFilter(),
  });

  return { isLoading, error, vouchersType };
}
