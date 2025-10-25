import { useQuery } from "@tanstack/react-query";
import { getVoucherItemTemplateUrl } from "../../store/api/apiVoucherItems";

export function useVoucherItemTemplate() {
  const {
    isLoading,
    data: voucherItemTemplate,
    error,
  } = useQuery({
    queryKey: ["voucherItemTemplate"],
    queryFn: () => getVoucherItemTemplateUrl(),
  });

  return { isLoading, error, voucherItemTemplate };
}
