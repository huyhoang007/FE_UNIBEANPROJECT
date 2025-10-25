import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";

export const voucherItemsServices = {
  getVoucherItems: ({
    state,
    sort,
    search,
    page,
    limit,
    campaignIds,
    campaignDetailIds,
    isLocked,
    isBought,
    isUsed,
  }) => {
    const rawParams = {
      state,
      sort,
      search: search ? search : undefined,
      page,
      limit,
      campaignIds,
      campaignDetailIds,
      isLocked,
      isBought,
      isUsed,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.voucherItems.base, {
      params,
    });
  },

  getVoucherItemsByBrandId: ({
    sort,
    search,
    page,
    limit,
    state,
    brandIds,
  }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
      state,
      brandIds,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.voucherItems.base, {
      params,
    });
  },

  getVoucherItemById: (voucherItemId) => {
    return axiosClient.get(
      apiEndPoints.voucherItems.getVoucherItemById(voucherItemId)
    );
  },

  getVoucherItemTemplateUrl: () => {
    return axiosClient.get(apiEndPoints.voucherItems.template, {
      responseType: "blob",
    });
  },

  createVoucherItem: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.voucherItems.base}`, params, {
      responseType: "blob",
    });
  },

  createVoucherItemTemplate: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.voucherItems.template}`, params, {
      responseType: "blob",
    });
  },

  deleteVoucherItemById: ({ voucherItemId }) => {
    return axiosClient.delete(
      `${apiEndPoints.voucherItems.base}/${voucherItemId}`
    );
  },
};
