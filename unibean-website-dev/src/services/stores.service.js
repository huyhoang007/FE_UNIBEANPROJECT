import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const storesServices = {
    getStores: ({ state, sort, search, page, limit, brandIds, areaIds }) => {
        const rawParams = {
            state,
            sort,
            search: search ? search : undefined,
            page,
            limit,
            brandIds,
            areaIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.stores.base, {
            params,
        });
    },

    getStoreById: (storeId) => {
        return axiosClient.get(apiEndPoints.stores.getStoreById(storeId));
    },

    getStoreFilter: ({ sort, page, limit, brandIds }) => {
        const rawParams = {
            sort,
            page,
            limit,
            brandIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.stores.base, {
            params,
        });
    },

    updateStoreById: ({ storeId, params }) => {
        return axiosClient.put(
            `${apiEndPoints.stores.base}/${storeId}`,
            params
        );
    },
    createStore: ({ params }) => {
        return axiosClient.post(`${apiEndPoints.stores.base}`, params);
    },
    deleteStoreById: ({ storeId }) => {
        return axiosClient.delete(`${apiEndPoints.stores.base}/${storeId}`);
    }
};