import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const vouchersServices = {
  getVoucherFilter: ({ sort, page, limit, brandIds }) => {
    const rawParams = {
      sort,
      page,
      limit,
      brandIds,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.vouchers.base, {
      params,
    });
  },

  getVouchers: ({ sort, search, page, limit, state, brandIds }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
      state,
      brandIds,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.vouchers.base, {
      params,
    });
  },

  getVouchersFilter: ({ sort, page, limit, state, brandIds }) => {
    const rawParams = {
      sort,
      page,
      limit,
      state,
      brandIds,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.vouchers.base, {
      params,
    });
  },

  getVoucherById: (voucherId) => {
    return axiosClient.get(apiEndPoints.vouchers.getVoucherById(voucherId));
  },
  updateVoucherById: ({ voucherId, params }) => {
    return axiosClient.put(
      `${apiEndPoints.vouchers.base}/${voucherId}`,
      params
    );
  },
  createVoucher: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.vouchers.base}`, params);
  },
  deleteVoucherById: ({ voucherId }) => {
    return axiosClient.delete(`${apiEndPoints.vouchers.base}/${voucherId}`);
  },
};
