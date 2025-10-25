import { useQuery } from "@tanstack/react-query";
import { getStationById } from "../../store/api/apiStations";

export function useStationStaff(stationId) {
  const {
    isLoading,
    data: station,
    error,
  } = useQuery({
    queryKey: ["station"],
    queryFn: () => getStationById(stationId),
    retry: false,
  });

  return { isLoading, error, station };
}
