import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";

export const ordersServices = {
    getOrders: ({ state, sort, search, page, limit, stationIds, studentIds, stateIds }) => {
        const rawParams = {
            state,
            sort,
            search: search ? search : undefined,
            page,
            limit,
            stationIds,
            studentIds,
            stateIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.orders.base, {
            params,
        });
    },
    getOrderById: (orderId) => {
        return axiosClient.get(apiEndPoints.orders.getOrderById(orderId));
    },
    updateOrderStateById: (orderId, { params }) => {
        return axiosClient.post(apiEndPoints.orders.updateOrderStateById(orderId), params);
    }
};
