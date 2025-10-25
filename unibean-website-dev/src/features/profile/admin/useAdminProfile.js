import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getAdminById } from "../../../store/api/apiAdmins";

export function useAdminProfile() {
    const adminId = storageService.getLoginId();
    const {
        isLoading,
        data: admin,
        error,
    } = useQuery({
        queryKey: ["admin", adminId],
        queryFn: () => getAdminById(adminId),
        retry: false,
    });

    return { isLoading, error, admin };
}
