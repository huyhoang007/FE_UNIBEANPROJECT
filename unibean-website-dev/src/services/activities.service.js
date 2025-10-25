import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";

export const activitiesServices = {
    getActivities: ({ state, sort, search, page, limit, voucherIds, storeIds, typeIds }) => {
        const rawParams = {
            state,
            sort,
            search: search ? search : undefined,
            page,
            limit,
            voucherIds,
            storeIds,
            typeIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.activities.base, {
            params,
        });
    },
    getActivityById: (activityId) => {
        return axiosClient.get(apiEndPoints.activities.getActivityById(activityId));
    }
};
