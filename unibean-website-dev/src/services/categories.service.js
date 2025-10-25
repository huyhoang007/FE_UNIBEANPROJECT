import axiosClient from "./axiosClient";
import { apiEndPoints } from "./api-endpoints.service";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
export const categoriesServices = {
  getCategories: ({ sort, search, page, limit }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.categories.base, {
      params,
    });
  },
  getCategoryFilter: ({ sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.categories.base, {
      params,
    });
  },
  getCategoryById: (categoryId) => {
    return axiosClient.get(apiEndPoints.categories.getCategoryById(categoryId));
  },
  updateCategoryById: ({ categoryId, params }) => {
    return axiosClient.put(
      `${apiEndPoints.categories.base}/${categoryId}`,
      params
    );
  },
  createCategory: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.categories.base}`, params);
  },
  deleteCategoryById: ({ categoryId }) => {
    return axiosClient.delete(`${apiEndPoints.categories.base}/${categoryId}`);
  },
};
