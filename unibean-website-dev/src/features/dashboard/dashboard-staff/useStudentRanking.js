import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getStudentRankingByStaffId } from "../../../store/api/apiDashboard";

export function useStudentRanking() {
  const staffId = storageService.getLoginId();
  const { isLoading, data: studentRankingStaff } = useQuery({
    queryFn: () => getStudentRankingByStaffId(staffId),
    queryKey: ["studentRankingStaff"],
  });

  return { isLoading, studentRankingStaff };
}
