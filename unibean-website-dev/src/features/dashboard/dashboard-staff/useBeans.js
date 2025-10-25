import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getBeansStaff } from "../../../store/api/apiDashboard";

export function useBeans() {
  const staffId = storageService.getLoginId();
  const { isLoading, data: beansStaff } = useQuery({
    queryFn: () => getBeansStaff(staffId),
    queryKey: ["beansStaff"],
  });

  return { isLoading, beansStaff };
}
