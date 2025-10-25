import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const brandsServices = {
  getBrandFilter: ({ sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.brands.base, {
      params,
    });
  },
  getBrands: ({ sort, search, page, limit, state }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
      state,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.brands.base, {
      params,
    });
  },
  getBrandById: (brandId) => {
    return axiosClient.get(apiEndPoints.brands.getBrandById(brandId));
  },
  getCampaignsByBrandId: (brandId, { sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.brands.getCampaignsByBrandId(brandId), {
      params,
    });
  },

  getHistoriesByBrandId: (brandId, { sort, page, limit, search }) => {
    const rawParams = {
      sort,
      page,
      limit,
      search,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.brands.getHistoriesByBrandId(brandId), {
      params,
    });
  },

  getStoresByBrandId: (brandId, { sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.brands.getStoresByBrandId(brandId), {
      params,
    });
  },

  getVouchersByBrandId: (brandId, { sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.brands.getVouchersByBrandId(brandId), {
      params,
    });
  },

  updateBrandById: ({ brandId, params }) => {
    return axiosClient.put(`${apiEndPoints.brands.base}/${brandId}`, params);
  },
  createBrand: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.brands.base}`, params);
  },
  deleteBrandById: ({ brandId }) => {
    return axiosClient.delete(`${apiEndPoints.brands.base}/${brandId}`);
  },
};
