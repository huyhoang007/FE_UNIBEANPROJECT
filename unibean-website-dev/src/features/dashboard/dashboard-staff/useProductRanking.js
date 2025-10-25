import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getProductRanking } from "../../../store/api/apiDashboard";

export function useProductRanking() {
  const staffId = storageService.getLoginId();
  const { isLoading, data: productRankingAdmin } = useQuery({
    queryFn: () => getProductRanking(staffId),
    queryKey: ["productRankingAdmin"],
  });

  return { isLoading, productRankingAdmin };
}
