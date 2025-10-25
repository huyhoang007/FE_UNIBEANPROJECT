import { useState } from "react";
import TableOperations from "../../../ui/TableOperations";
import { FilterButtonRadio, StyledFilterRadio } from "../../../ui/custom/Filter/Radio/RadioOptions";
import MyFilter, { MySelectFilter } from "../../../ui/custom/Select/SelectFilter/MyFilter";
import { useActivity } from "./useActivity";
import { useFilterStore } from "./useFilterStore";
import { useFilterVoucher } from "./useFilterVoucher";

function ActivityFilter() {
    const {
        isLoading,
        typeFilterValue,
        setTypeFilterValue
    } = useActivity();
    const { vouchers } = useFilterVoucher();
    const { stores } = useFilterStore();
    const [selectedOptionVoucher, setSelectedOptionVoucher] = useState([]);
    const [selectedOptionStore, setSelectedOptionStore] = useState([]);

    if (isLoading) return;

    const optionStates = [
        {
            key: "All",
            id: undefined,
            value: "Tất cả",
            label: "Tất cả"
        },
        {
            key: "1",
            id: "1",
            value: "Đã mua",
            label: "Đã mua"
        },
        {
            key: "2",
            id: "2",
            value: "Đã sử dụng",
            label: "Đã sử dụng"
        },
        {
            key: "3",
            id: "3",
            value: "Hoàn trả",
            label: "Hoàn trả"
        }
    ];
    const handleChangeState = (e) => {
        const selectedOptionState = e.target.dataset.id;
        setTypeFilterValue(selectedOptionState);
    };

    const optionVouchers = vouchers?.map((voucher) => ({
        value: voucher.id,
        label: voucher.voucherName,
    }));

    const optionsStores = stores?.map((store) => ({
        value: store.id,
        label: store.storeName,
    }));

    return (
        <TableOperations>
            <StyledFilterRadio>
                {optionStates.map((option) => (
                    <FilterButtonRadio
                        key={option.key}
                        data-id={option.id}
                        onClick={handleChangeState}
                        $active={typeFilterValue === option.id}
                        disabled={option.id === typeFilterValue}
                    >
                        {option.label}
                    </FilterButtonRadio>
                ))}
            </StyledFilterRadio>

            <MyFilter>
                <MySelectFilter
                    paramName="voucherIds"
                    selectOption={setSelectedOptionVoucher}
                    selectName="selectVoucher"
                    placeholder="Ưu đãi..."
                    optionFilter={optionVouchers}
                    valueFilter={selectedOptionVoucher}
                />

                <MySelectFilter
                    paramName="storeIds"
                    selectOption={setSelectedOptionStore}
                    selectName="selectStore"
                    placeholder="Cửa hàng..."
                    optionFilter={optionsStores}
                    valueFilter={selectedOptionStore}
                />
            </MyFilter>
        </TableOperations>
    );
};

export default ActivityFilter;