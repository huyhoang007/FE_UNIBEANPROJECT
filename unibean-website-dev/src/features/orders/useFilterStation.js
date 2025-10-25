import { useQuery } from "@tanstack/react-query";
import { getStationFilter } from "../../store/api/apiStations";

export function useFilterStation() {

    const {
        isLoading,
        data: stations,
        error
    } = useQuery({
        queryKey: ["stationFilter"],
        queryFn: () => getStationFilter()
    });

    return { isLoading, stations, error };
}
