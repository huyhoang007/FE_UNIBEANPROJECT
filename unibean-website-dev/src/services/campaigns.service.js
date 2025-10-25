import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";

export const campaignsServices = {
    getCampaigns: ({ sort, search, page, limit, brandIds, typeIds, stateIds }) => {
        const rawParams = {
            sort,
            search: search ? search : undefined,
            page,
            limit,
            brandIds,
            typeIds,
            stateIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.campaigns.base, {
            params,
        });
    },
    getCampaignById: (campaignId) => {
        return axiosClient.get(apiEndPoints.campaigns.getCampaignById(campaignId));
    },
    updateCampaignStateById: (campaignId, stateId, reason) => {
        return axiosClient.put(apiEndPoints.campaigns.updateCampaignStateById(campaignId, stateId), reason ? reason : "", {
            headers: {
                'Content-Type': 'application/json'
            }
        });
    },
    getCampaignStoreByCampaignId: (campaignId, { state, sort, search, page, limit, brandIds, areaIds }) => {
        const rawParams = {
            sort,
            search: search ? search : undefined,
            page,
            limit,
            state,
            brandIds,
            areaIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.campaigns.getCampaignStoresById(campaignId),
            { params }
        );
    },
    getCampaignCampusByCampaignId: (campaignId, { state, sort, search, page, limit, universityIds, areaIds }) => {
        const rawParams = {
            sort,
            search: search ? search : undefined,
            page,
            limit,
            state,
            universityIds,
            areaIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.campaigns.getCampaignCampusById(campaignId),
            { params }
        );
    },
    getCampaignMajorByCampaignId: (campaignId, { state, sort, search, page, limit }) => {
        const rawParams = {
            sort,
            search: search ? search : undefined,
            page,
            limit,
            state
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.campaigns.getCampaignMajorById(campaignId),
            { params }
        );
    },
    getCampaignVoucherByCampaignId: (campaignId, { state, sort, search, page, limit, typeIds }) => {
        const rawParams = {
            state,
            sort,
            search: search ? search : undefined,
            page,
            limit,
            typeIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.campaigns.getCampaignVoucherById(campaignId),
            { params }
        );
    },
    getCampaignVoucherDetails: (campaignId, voucherId) => {
        return axiosClient.get(apiEndPoints.campaigns.getCampaignVoucherDetailsById(campaignId, voucherId));
    },
    getCampaignActivityByCampaignId: (campaignId, { sort, search, page, limit, stateIds }) => {
        const rawParams = {
            sort,
            search: search ? search : undefined,
            page,
            limit,
            stateIds
        };
        const params = removeUndefinedProps(rawParams);
        return axiosClient.get(apiEndPoints.campaigns.getCampaignActivityById(campaignId),
            { params }
        );
    },
    updateCampaignById: ({ campaignId, params }) => {
        return axiosClient.put(
            `${apiEndPoints.campaigns.base}/${campaignId}`,
            params
        );
    },
    createCampaign: ({ params }) => {
        return axiosClient.post(`${apiEndPoints.campaigns.base}`, params);
    },
    deleteCampaignById: ({ campaignId }) => {
        return axiosClient.delete(`${apiEndPoints.campaigns.base}/${campaignId}`);
    }
};
