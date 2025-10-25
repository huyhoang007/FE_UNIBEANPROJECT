import axiosClient from "./axiosClient";
import { apiEndPoints } from "./api-endpoints.service";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
export const dashboardServices = {
  getTitles: (adminId) => {
    return axiosClient.get(apiEndPoints.admins.getTitles(adminId));
  },
  getTitlesBrand: (brandId) => {
    return axiosClient.get(apiEndPoints.brands.getTitlesBrand(brandId));
  },

  getTitlesStaff: (staffId) => {
    return axiosClient.get(apiEndPoints.staffs.getTitlesStaff(staffId));
  },
  // getDataColumnChart: (adminId) => {
  //   return axiosClient.get(apiEndPoints.admins.getDataColumnChart(adminId));
  // },

  getDataColumnChart: (adminId, { fromDate, toDate }) => {
    const rawParams = {
      fromDate,
      toDate,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.admins.getDataColumnChart(adminId), {
      params,
    });
  },

  getDataColumnChartBrand: (brandId, { fromDate, toDate }) => {
    const rawParams = {
      fromDate,
      toDate,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(
      apiEndPoints.brands.getDataColumnChartBrand(brandId),
      {
        params,
      }
    );
  },

  getDataColumnChartStaff: (staffId, { fromDate, toDate }) => {
    const rawParams = {
      fromDate,
      toDate,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(
      apiEndPoints.staffs.getDataColumnChartStaff(staffId),
      {
        params,
      }
    );
  },

  getBeans: (adminId) => {
    return axiosClient.get(apiEndPoints.admins.getBeans(adminId));
  },
  getBeansBrand: (brandId) => {
    return axiosClient.get(apiEndPoints.brands.getBeansBrand(brandId));
  },
  getBeansStaff: (staffId) => {
    return axiosClient.get(apiEndPoints.staffs.getBeansStaff(staffId));
  },

  getBrandRanking: (adminId) => {
    return axiosClient.get(apiEndPoints.admins.getBrandRanking(adminId));
  },
  getStudentRanking: (adminId) => {
    return axiosClient.get(apiEndPoints.admins.getStudentRanking(adminId));
  },

  getCampaignRanking: (brandId) => {
    return axiosClient.get(apiEndPoints.brands.getCampaignRanking(brandId));
  },
  getStudentRankingByBrandId: (brandId) => {
    return axiosClient.get(
      apiEndPoints.brands.getStudentRankingByBrandId(brandId)
    );
  },

  getProductRanking: (staffId) => {
    return axiosClient.get(apiEndPoints.staffs.getProductRanking(staffId));
  },
  getStudentRankingByStaffId: (staffId) => {
    return axiosClient.get(
      apiEndPoints.staffs.getStudentRankingByStaffId(staffId)
    );
  },
};
