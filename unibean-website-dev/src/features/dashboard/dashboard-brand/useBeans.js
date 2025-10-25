import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getBeansBrand } from "../../../store/api/apiDashboard";

export function useBeans() {
  const brandId = storageService.getLoginId();
  const { isLoading, data: beansBrand } = useQuery({
    queryFn: () => getBeansBrand(brandId),
    queryKey: ["beansBrand"],
  });

  return { isLoading, beansBrand };
}
