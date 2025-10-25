import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const adminsServices = {
    getAdmins: ({ state, sort, search, page, limit }) => {
        const rawParams = {
            state,
            sort,
            search: search ? search : undefined,
            page,
            limit
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.admins.base, {
            params,
        });
    },

    getAdminById: (adminId) => {
        return axiosClient.get(apiEndPoints.admins.getProfile(adminId));
    },

    getAdminFilter: ({ sort, page, limit }) => {
        const rawParams = {
            sort,
            page,
            limit
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.admins.base, {
            params,
        });
    },

    updateAdminById: ({ adminId, params }) => {
        return axiosClient.put(
            `${apiEndPoints.admins.base}/${adminId}`,
            params
        );
    }
};