import { useQuery } from "@tanstack/react-query";
import { getStaffById } from "../../store/api/apiStaffs";
import storageService from "../../services/storageService";

export function useStaff() {
  const staffId = storageService.getLoginId();
  const {
    isLoading,
    data: staffStation,
    error,
  } = useQuery({
    queryKey: ["staffStation"],
    queryFn: () => getStaffById(staffId),
    retry: false,
  });

  return { isLoading, error, staffStation };
}
