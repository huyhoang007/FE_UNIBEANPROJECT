import toast from "react-hot-toast";
import { dashboardServices } from "../../services/dashboards.service";

export async function getTitles(adminId) {
  try {
    const response = await dashboardServices.getTitles(adminId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getTitlesBrand(brandId) {
  try {
    const response = await dashboardServices.getTitlesBrand(brandId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getTitlesStaff(staffId) {
  try {
    const response = await dashboardServices.getTitlesStaff(staffId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getDataColumnChart(adminId, { fromDate, toDate }) {
  try {
    const response = await dashboardServices.getDataColumnChart(adminId, {
      fromDate,
      toDate,
    });
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getDataColumnChartBrand(brandId, { fromDate, toDate }) {
  try {
    const response = await dashboardServices.getDataColumnChartBrand(brandId, {
      fromDate,
      toDate,
    });
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getDataColumnChartStaff(staffId, { fromDate, toDate }) {
  try {
    const response = await dashboardServices.getDataColumnChartStaff(staffId, {
      fromDate,
      toDate,
    });
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getBeans(adminId) {
  try {
    const response = await dashboardServices.getBeans(adminId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getBeansBrand(brandId) {
  try {
    const response = await dashboardServices.getBeansBrand(brandId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getBeansStaff(staffId) {
  try {
    const response = await dashboardServices.getBeansStaff(staffId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getBrandRanking(adminId) {
  try {
    const response = await dashboardServices.getBrandRanking(adminId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getStudentRanking(adminId) {
  try {
    const response = await dashboardServices.getStudentRanking(adminId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getCampaignRanking(brandId) {
  try {
    const response = await dashboardServices.getCampaignRanking(brandId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getStudentRankingByBrandId(brandId) {
  try {
    const response = await dashboardServices.getStudentRankingByBrandId(
      brandId
    );
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getProductRanking(staffId) {
  try {
    const response = await dashboardServices.getProductRanking(staffId);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getStudentRankingByStaffId(staffId) {
  try {
    const response = await dashboardServices.getStudentRankingByStaffId(
      staffId
    );
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}
