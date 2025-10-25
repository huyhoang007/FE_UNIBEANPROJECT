import { FilterButtonRadio, StyledFilterRadio } from "../../../../ui/custom/Filter/Radio/RadioOptions";
import { useOrder } from "../useOrder";
import "./order-filter.scss";

function OrderFilter() {
    const {
        isLoading,
        statesFilterValue,
        setStatesFilterValue
    } = useOrder();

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
            value: "Đặt hàng thành công",
            label: "Đặt hàng thành công"
        },
        {
            key: "2",
            id: "2",
            value: "Xác nhận đơn hàng",
            label: "Xác nhận đơn hàng"
        },
        {
            key: "3",
            id: "3",
            value: "Chuẩn bị đơn hàng",
            label: "Chuẩn bị đơn hàng"
        },
        {
            key: "4",
            id: "4",
            value: "Hàng đã tới trạm",
            label: "Hàng đã tới trạm"
        },
        {
            key: "5",
            id: "5",
            value: "Đã nhận hàng",
            label: "Đã nhận hàng"
        },
        {
            key: "6",
            id: "6",
            value: "Đã hủy",
            label: "Đã hủy"
        }
    ];

    const handleChangeState = (e) => {
        const selectedOptionState = e.target.dataset.id;
        setStatesFilterValue(selectedOptionState);
    };

    return (
        <StyledFilterRadio>
            {optionStates.map((option) => (
                <FilterButtonRadio
                    key={option.key}
                    data-id={option.id}
                    onClick={handleChangeState}
                    $active={statesFilterValue === option.id}
                    disabled={option.id === statesFilterValue}
                >
                    {option.label}
                </FilterButtonRadio>
            ))}
        </StyledFilterRadio>
    );
};

export default OrderFilter;