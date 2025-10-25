import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getBrandById } from "../../store/api/apiBrands";

export function useBrand() {
  const { brandId } = useParams();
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
