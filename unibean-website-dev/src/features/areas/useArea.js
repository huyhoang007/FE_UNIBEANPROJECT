import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getAreaById } from "../../store/api/apiAreas";

export function useArea() {
  const { areaId } = useParams();
  const {
    isLoading,
    data: area,
    error,
  } = useQuery({
    queryKey: ["area"],
    queryFn: () => getAreaById(areaId),
    retry: false,
  });

  return { isLoading, error, area };
}
