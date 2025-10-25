import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getDataColumnChartStaff } from "../../../store/api/apiDashboard";

export function useDataColumnChart() {
  const fromDate = "2024-03-12";
  const toDate = "2024-03-20";
  const staffId = storageService.getLoginId();

  const { isLoading, data: dataColumnChartStaff } = useQuery({
    queryFn: () => getDataColumnChartStaff(staffId, { fromDate, toDate }),
    queryKey: ["dataColumnChartStaff"],
  });

  return { isLoading, dataColumnChartStaff };
}
