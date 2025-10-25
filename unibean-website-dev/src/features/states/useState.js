import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getStateById } from "../../store/api/apiStates";

export function useState() {
  const { stateId } = useParams();
  const {
    isLoading,
    data: state,
    error,
  } = useQuery({
    queryKey: ["state"],
    queryFn: () => getStateById(stateId),
    retry: false,
  });

  return { isLoading, error, state };
}
