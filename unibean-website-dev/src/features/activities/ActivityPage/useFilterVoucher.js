import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getVoucherFilter } from "../../../store/api/apiVouchers";

export function useFilterVoucher() {
    const [brandsFilterValue, setBrandsFilterValue] = useState(null);
    const {
        isLoading,
        data: vouchers,
        error
    } = useQuery({
        queryKey: ["voucherFilter"],
        queryFn: () => getVoucherFilter({ brandsFilterValue })
    });

    return { isLoading, vouchers, error };
}
