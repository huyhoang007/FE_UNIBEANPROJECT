import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getTitlesStaff } from "../../../store/api/apiDashboard";

export function useTitles() {
  const staffId = storageService.getLoginId();
  const { isLoading, data: titlesStaff } = useQuery({
    queryFn: () => getTitlesStaff(staffId),
    queryKey: ["titlesStaff"],
  });

  return { isLoading, titlesStaff };
}
