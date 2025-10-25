import axiosClient from "./axiosClient";
import { apiEndPoints } from "./api-endpoints.service";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
export const voucherTypeServices = {
  getVoucherType: ({ sort, search, page, limit }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.voucherType.base, {
      params,
    });
  },
  getVouchersTypeFilter: ({ sort, page, limit, state }) => {
    const rawParams = {
      sort,
      page,
      limit,
      state,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.voucherType.base, {
      params,
    });
  },
  getVoucherTypeById: (voucherTypeId) => {
    return axiosClient.get(
      apiEndPoints.voucherType.getVoucherTypeById(voucherTypeId)
    );
  },
  updateVoucherTypeById: ({ voucherTypeId, params }) => {
    return axiosClient.put(
      `${apiEndPoints.voucherType.base}/${voucherTypeId}`,
      params
    );
  },
  createVoucherType: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.voucherType.base}`, params);
  },
  deleteVoucherTypeById: ({ voucherTypeId }) => {
    return axiosClient.delete(
      `${apiEndPoints.voucherType.base}/${voucherTypeId}`
    );
  },
};
