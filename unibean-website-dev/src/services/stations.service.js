import axiosClient from "./axiosClient";
import { apiEndPoints } from "./api-endpoints.service";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
export const stationsServices = {
  getStations: ({ sort, search, page, limit, stateIds }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
      stateIds,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.stations.base, {
      params,
    });
  },
  getStationFilter: ({ sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.stations.base, {
      params,
    });
  },
  getStationById: (stationId) => {
    return axiosClient.get(apiEndPoints.stations.getStationById(stationId));
  },
  updateStationById: ({ stationId, params }) => {
    return axiosClient.put(
      `${apiEndPoints.stations.base}/${stationId}`,
      params
    );
  },
  createStation: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.stations.base}`, params);
  },
  deleteStationById: ({ stationId }) => {
    return axiosClient.delete(`${apiEndPoints.stations.base}/${stationId}`);
  },

  updateStationState: ({ stationId, stateId }) => {
    const rawParams = { stateId };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.put(
      `${apiEndPoints.stations.base}/${stationId}/states/${stateId}`,
      params
    );
  },
};
