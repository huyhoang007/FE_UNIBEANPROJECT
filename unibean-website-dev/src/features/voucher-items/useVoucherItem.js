import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getVoucherItemById } from "../../store/api/apiVoucherItems";

export function useVoucherItem() {
  const { voucherItemId } = useParams();
  const {
    isLoading,
    data: voucherItem,
    error,
  } = useQuery({
    queryKey: ["voucherItem"],
    queryFn: () => getVoucherItemById(voucherItemId),
    retry: false,
  });

  return { isLoading, error, voucherItem };
}
