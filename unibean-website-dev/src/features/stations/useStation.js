import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getStationById } from "../../store/api/apiStations";

export function useStation() {
  const { stationId } = useParams();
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
