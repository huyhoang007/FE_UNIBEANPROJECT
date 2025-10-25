import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getVoucherTypeById } from "../../../store/api/apiVoucherType";

export function useVoucherType() {
  const { voucherTypeId } = useParams();
  const {
    isLoading,
    data: voucherType,
    error,
  } = useQuery({
    queryKey: ["voucherType"],
    queryFn: () => getVoucherTypeById(voucherTypeId),
    retry: false,
  });

  return { isLoading, error, voucherType };
}
