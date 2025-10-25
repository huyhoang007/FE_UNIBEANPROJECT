import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getActivityById } from "../../../store/api/apiActivities";

export function useActivityDetails() {
    const { activityId } = useParams();

    const {
        isLoading,
        data: activity,
        error
    } = useQuery({
        queryKey: ["activity", activityId],
        queryFn: () => getActivityById(activityId),
        retry: false
    });

    return {
        isLoading, activity, error
    };
}