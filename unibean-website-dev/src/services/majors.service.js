import axiosClient from "./axiosClient";
import { apiEndPoints } from "./api-endpoints.service";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const majorsServices = {
  getMajors: ({ sort, search, page, limit, state }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
      state,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.majors.base, {
      params,
    });
  },

  getMajorById: (majorId) => {
    return axiosClient.get(apiEndPoints.majors.getMajorById(majorId));
  },

  getMajorsFilter: ({ sort, page, limit, state }) => {
    const rawParams = {
      sort,
      page,
      limit,
      state,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.majors.base, {
      params,
    });
  },

  updateMajorById: ({ majorId, params }) => {
    return axiosClient.put(`${apiEndPoints.majors.base}/${majorId}`, params);
  },
  createMajor: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.majors.base}`, params);
  },
  deleteMajorById: ({ majorId }) => {
    return axiosClient.delete(`${apiEndPoints.majors.base}/${majorId}`);
  },
};
