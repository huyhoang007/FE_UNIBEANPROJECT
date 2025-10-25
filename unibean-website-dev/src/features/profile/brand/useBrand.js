import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getBrandById } from "../../../store/api/apiBrands";

export function useBrand() {
  const brandId = storageService.getLoginId();

  const {
    isLoading,
    data: brand,
    error,
  } = useQuery({
    queryKey: ["brand"],
    queryFn: () => getBrandById(brandId),
    retry: false,
  });

  return { isLoading, error, brand };
}
