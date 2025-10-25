import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";

export const staffsServices = {
    getStaffs: ({ state, sort, search, page, limit, stationIds }) => {
        const rawParams = {
            state,
            sort,
            search: search ? search : undefined,
            page,
            limit,
            stationIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.staffs.base, {
            params,
        });
    },
    getStaffById: (staffId) => {
        return axiosClient.get(apiEndPoints.staffs.getStaffById(staffId));
    },
    updateStaffById: ({ staffId, params }) => {
        return axiosClient.put(
            `${apiEndPoints.staffs.base}/${staffId}`,
            params
        );
    },
    createStaff: ({ params }) => {
        return axiosClient.post(`${apiEndPoints.staffs.base}`, params);
    },
    deleteStaffById: ({ staffId }) => {
        return axiosClient.delete(`${apiEndPoints.staffs.base}/${staffId}`);
    }
};
