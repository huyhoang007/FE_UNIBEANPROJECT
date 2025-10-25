import axiosClient from "./axiosClient";
import { apiEndPoints } from "./api-endpoints.service";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const campusesServices = {
  getCampuses: ({ sort, search, page, limit, state }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
      state,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.campuses.base, {
      params,
    });
  },

  getCampusById: (campusId) => {
    return axiosClient.get(apiEndPoints.campuses.getCampusById(campusId));
  },

  getCampusesFilter: ({ sort, page, limit, state, universityIds }) => {
    const rawParams = {
      sort,
      page,
      limit,
      state,
      universityIds,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.campuses.base, {
      params,
    });
  },

  getCampaignCampusFilter: ({ sort, page, limit, areaIds }) => {
    const rawParams = {
      sort,
      page,
      limit,
      areaIds,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.campuses.base, {
      params,
    });
  },

  getCampusesUniversity: ({
    state,
    sort,
    search,
    page,
    limit,
    universityIds,
    areaIds,
  }) => {
    const rawParams = {
      state,
      sort,
      search: search ? search : undefined,
      page,
      limit,
      universityIds,
      areaIds,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.campuses.base, {
      params,
    });
  },
  updateCampusById: ({ campusId, params }) => {
    return axiosClient.put(`${apiEndPoints.campuses.base}/${campusId}`, params);
  },
  createCampus: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.campuses.base}`, params);
  },
  deleteCampusById: ({ campusId }) => {
    return axiosClient.delete(`${apiEndPoints.campuses.base}/${campusId}`);
  },
};
