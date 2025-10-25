import { useQuery } from "@tanstack/react-query";
import { getMajorsFilter } from "../../store/api/apiMajors";

export function useMajorsFilter() {
  const {
    isLoading,
    data: majorsFilter,
    error,
  } = useQuery({
    queryKey: ["majorsFilter"],
    queryFn: () => getMajorsFilter(),
  });

  return { isLoading, error, majorsFilter };
}
