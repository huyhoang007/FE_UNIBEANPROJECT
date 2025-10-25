import axiosClient from "./axiosClient";
import { apiEndPoints } from "./api-endpoints.service";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const campaignTypeServices = {
  getCampaignTypes: ({ sort, search, page, limit }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.campaignType.base, {
      params,
    });
  },
  getCampaignTypeFilter: ({ sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.campaignType.base, {
      params,
    });
  },
  getCampaignTypeById: (campaignTypeId) => {
    return axiosClient.get(
      apiEndPoints.campaignType.getCampaignTypeById(campaignTypeId)
    );
  },
  updateCampaignTypeById: ({ campaignTypeId, params }) => {
    return axiosClient.put(
      `${apiEndPoints.campaignType.base}/${campaignTypeId}`,
      params
    );
  },
  createCampaignType: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.campaignType.base}`, params);
  },
  deleteCampaignTypeById: ({ campaignTypeId }) => {
    return axiosClient.delete(
      `${apiEndPoints.campaignType.base}/${campaignTypeId}`
    );
  },
};
