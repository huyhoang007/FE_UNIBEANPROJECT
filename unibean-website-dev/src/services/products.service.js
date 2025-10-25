import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";

export const productsServices = {
  getProducts: ({ state, sort, search, page, limit, categoryIds }) => {
    const rawParams = {
      state,
      sort,
      search: search ? search : undefined,
      page,
      limit,
      categoryIds
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.products.base, {
      params,
    });
  },
  getProductById: (productId) => {
    return axiosClient.get(apiEndPoints.products.getProductById(productId));
  },
  updateProductById: ({ productId, params }) => {
    return axiosClient.put(
      `${apiEndPoints.products.base}/${productId}`,
      params
    );
  },
  createProduct: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.products.base}`, params);
  },
  deleteProductById: ({ productId }) => {
    return axiosClient.delete(`${apiEndPoints.products.base}/${productId}`);
  }
};
