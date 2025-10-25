import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getTitlesBrand } from "../../../store/api/apiDashboard";

export function useTitles() {
  const brandId = storageService.getLoginId();
  const { isLoading, data: titlesBrand } = useQuery({
    queryFn: () => getTitlesBrand(brandId),
    queryKey: ["titlesBrand"],
  });

  return { isLoading, titlesBrand };
}
