import toast from "react-hot-toast";
import { ordersServices } from "../../services/orders.service";
import storageService from "../../services/storageService";

export async function getOrders({ state, sort, search, page, limit,
    stationsFilterValue, studentsFilterValue, statesFilterValue }) {
    try {
        const role = storageService.getRoleLogin();
        const params = {
            state: state,
            sort: sort,
            search,
            page: page,
            limit: limit,
            stationIds: stationsFilterValue && stationsFilterValue.length > 0 ? {} : undefined,
            studentIds: studentsFilterValue && studentsFilterValue.length > 0 ? {} : undefined,
            stateIds: statesFilterValue && statesFilterValue.length > 0 ? {} : undefined
        };

        if (stationsFilterValue && Array.isArray(stationsFilterValue)) {
            stationsFilterValue.forEach((stationId, index) => {
                params.stationIds[index] = stationId;
            });
        }
        else {
            if (stationsFilterValue === null && role === "Staff") {
                params.stationIds = '';
            }
            else {
                params.stationIds = stationsFilterValue;
            }
        }

        if (studentsFilterValue && Array.isArray(studentsFilterValue)) {
            studentsFilterValue.forEach((studentId, index) => {
                params.studentIds[index] = studentId;
            });
        }

        if (statesFilterValue) {
            params.stateIds = statesFilterValue;
        }

        const response = await ordersServices.getOrders(params);
        return response.data;

    } catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            toast.error(error.response.data);
        }
    }
}

export async function getOrderById(orderId) {
    try {
        const response = await ordersServices.getOrderById(orderId);
        return response.data;
    } catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            toast.error(error.response.data);
        }
    }
}

export async function updateOrderState(orderId, params) {
    try {
        const response = await ordersServices.updateOrderStateById(orderId, { params });
        if (response.status === 201) {
            toast.success("Cập nhật tình trạng thành công");
        }
        return response.data;
    } catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            toast.error(error.response.data);
        }
    }
}
