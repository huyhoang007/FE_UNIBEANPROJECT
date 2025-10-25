import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getStaffById } from "../../../store/api/apiStaffs";

export function useStaffProfile() {
    const staffId = storageService.getLoginId();
    const {
        isLoading,
        data: staff,
        error,
    } = useQuery({
        queryKey: ["staffProfile"],
        queryFn: () => getStaffById(staffId),
        retry: false,
    });

    return { isLoading, error, staff };
}
