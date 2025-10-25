import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";

export const validationsServices = {
    checkUserName: ({ userName }) => {
        return axiosClient.post(`${apiEndPoints.validations.base}/username`, { userName });
    },
    checkPhone: ({ phone }) => {
        return axiosClient.post(`${apiEndPoints.validations.base}/phone`, { phone });
    },
    checkEmail: ({ email }) => {
        return axiosClient.post(`${apiEndPoints.validations.base}/email`, { email });
    },
    checkBrandId: ({ brandId }) => {
        return axiosClient.post(`${apiEndPoints.validations.base}/brand-id`, { brandId });
    },
    checkCampaignTypeId: ({ typeId }) => {
        return axiosClient.post(`${apiEndPoints.validations.base}/type-id`, { typeId });
    },
    checkTimeCreateCampaign: ({ params }) => {
        return axiosClient.post(`${apiEndPoints.validations.base}/time`, params);
    },
    checkCampaignMSC: ({ params }) => {
        return axiosClient.post(`${apiEndPoints.validations.base}/campaign-msc`, params);
    },
    checkCampaignCD: ({ params }) => {
        return axiosClient.post(`${apiEndPoints.validations.base}/campaign-cd`, params);
    }
};