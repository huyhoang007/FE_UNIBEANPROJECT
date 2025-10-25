import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";

export const requestsServices = {
    getRequests: ({ state, sort, search, page, limit, brandIds }) => {
        const rawParams = {
            state,
            sort,
            search: search ? search : undefined,
            page,
            limit,
            brandIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.requests.base, {
            params,
        });
    },
    getRequestById: (requestId) => {
        return axiosClient.get(apiEndPoints.requests.getRequestById(requestId));
    },
    createRequestByAdminId: (adminId, { params }) => {
        return axiosClient.post(apiEndPoints.admins.createRequest(adminId), params);
    }
};
