import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const areasServices = {
  getAreas: ({ sort, search, page, limit }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.areas.base, {
      params,
    });
  },
  getAreaFilter: ({ sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.areas.base, {
      params,
    });
  },
  getAreaById: (areaId) => {
    return axiosClient.get(apiEndPoints.areas.getAreaById(areaId));
  },
  updateAreaById: ({ areaId, params }) => {
    return axiosClient.put(`${apiEndPoints.areas.base}/${areaId}`, params);
  },
  createArea: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.areas.base}`, params);
  },
  deleteAreaById: ({ areaId }) => {
    return axiosClient.delete(`${apiEndPoints.areas.base}/${areaId}`);
  },
};
