import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getStaffById } from "../../../store/api/apiStaffs";

export function useStaffDetails() {
    const { staffId } = useParams();
    const {
        isLoading,
        data: staff,
        error,
    } = useQuery({
        queryKey: ["staff", staffId],
        queryFn: () => getStaffById(staffId),
        retry: false,
    });

    return { isLoading, error, staff };
}
