import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getVoucherById } from "../../store/api/apiVouchers";

export function useVoucher() {
  const { voucherId } = useParams();
  const {
    isLoading,
    data: voucher,
    error,
  } = useQuery({
    queryKey: ["voucher"],
    queryFn: () => getVoucherById(voucherId),
    retry: false,
  });

  return { isLoading, error, voucher };
}
