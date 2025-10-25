import { useQuery } from "@tanstack/react-query";
import storageService from "../../../services/storageService";
import { getBrandById } from "../../../store/api/apiBrands";

export function useGetWalletBrand() {
    const brandId = storageService.getLoginId();

    const {
        isLoading: isWaiting,
        data: walletBrand,
        error
    } = useQuery({
        queryKey: ["walletBrand", brandId],
        queryFn: () => getBrandById(brandId)
    });

    return { isWaiting, walletBrand, error };
}
