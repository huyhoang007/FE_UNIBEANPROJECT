import axiosClient from "./axiosClient";
import { apiEndPoints } from "./api-endpoints.service";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const universitiesServices = {
  getUniversities: ({ sort, search, page, limit, state }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
      state,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.universities.base, {
      params,
    });
  },

  getUniversityById: (universityId) => {
    return axiosClient.get(
      apiEndPoints.universities.getUniversityById(universityId)
    );
  },

  getUniversitiesFilter: ({ sort, page, limit, state }) => {
    const rawParams = {
      sort,
      page,
      limit,
      state,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.universities.base, {
      params,
    });
  },
  updateUniversityById: ({ universityId, params }) => {
    return axiosClient.put(
      `${apiEndPoints.universities.base}/${universityId}`,
      params
    );
  },
  createUniversity: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.universities.base}`, params);
  },
  deleteUniversityById: ({ universityId }) => {
    return axiosClient.delete(`${apiEndPoints.universities.base}/${universityId}`);
  }
};
