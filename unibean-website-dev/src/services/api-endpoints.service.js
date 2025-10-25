export const apiEndPoints = {
  authentication: {
    base: "/login",
    sendVerificationCode: (email) => `/mail?email=${email}`,
    register: () => `/register`,
  },
  validations: {
    base: "validations",
  },
  admins: {
    base: "/admins",
    getProfile: (adminId) => `/admins/${adminId}`,
    createRequest: (adminId) => `/admins/${adminId}/requests`,
    getTitles: (adminId) => `/admins/${adminId}/title`,
    getDataColumnChart: (adminId) => `/admins/${adminId}/column-chart`,
    getBeans: (adminId) => `/admins/${adminId}/line-chart`,
    getBrandRanking: (adminId) => `/admins/${adminId}/brand-ranking`,
    getStudentRanking: (adminId) => `/admins/${adminId}/student-ranking`,
  },
  activities: {
    base: "/activities",
    getActivityById: (activityId) => `/activities/${activityId}`,
  },
  products: {
    base: "/products",
    getProductById: (productId) => `/products/${productId}`,
  },
  orders: {
    base: "/orders",
    getOrderById: (orderId) => `/orders/${orderId}`,
    updateOrderStateById: (orderId) => `/orders/${orderId}/states`,
  },
  students: {
    base: "/students",
    getStudentById: (studentId) => `/students/${studentId}`,
    getOrdersByStudentId: (studentId) => `/students/${studentId}/orders`,
    getHistoriesByStudentId: (studentId) => `/students/${studentId}/histories`,
    getChallengesByStudentId: (studentId) =>
      `/students/${studentId}/challenges`,
    getVouchersByStudentId: (studentId) => `/students/${studentId}/vouchers`,
    getWishlistsByStudentId: (studentId) => `/students/${studentId}/wishlists`,
    updateStudentState: (studentId, stateId) =>
      `/students/${studentId}/states/${stateId}`,
  },
  categories: {
    base: "/categories",
    getCategoryById: (categoryId) => `/categories/${categoryId}`,
  },
  voucherType: {
    base: "/voucher-types",
    getVoucherTypeById: (voucherTypeId) => `/voucher-types/${voucherTypeId}`,
  },
  campaignType: {
    base: "/campaign-types",
    getCampaignTypeById: (campaignTypeId) =>
      `/campaign-types/${campaignTypeId}`,
  },
  stations: {
    base: "/stations",
    getStationById: (stationId) => `/stations/${stationId}`,
  },
  requests: {
    base: "/requests",
    getRequestById: (requestId) => `/requests/${requestId}`,
  },
  brands: {
    base: "/brands",
    getBrandById: (brandId) => `/brands/${brandId}`,
    getCampaignsByBrandId: (brandId) => `/brands/${brandId}/campaigns`,
    getHistoriesByBrandId: (brandId) => `/brands/${brandId}/histories`,
    getStoresByBrandId: (brandId) => `/brands/${brandId}/stores`,
    getVouchersByBrandId: (brandId) => `/brands/${brandId}/vouchers`,
    getTitlesBrand: (brandId) => `/brands/${brandId}/title`,
    getDataColumnChartBrand: (brandId) => `/brands/${brandId}/column-chart`,
    getBeansBrand: (brandId) => `/brands/${brandId}/line-chart`,
    getCampaignRanking: (brandId) => `/brands/${brandId}/campaign-ranking`,
    getStudentRankingByBrandId: (brandId) =>
      `/brands/${brandId}/student-ranking`,
  },
  majors: {
    base: "/majors",
    getMajorById: (majorId) => `/majors/${majorId}`,
  },
  campuses: {
    base: "/campuses",
    getCampusById: (campusId) => `/campuses/${campusId}`,
  },
  universities: {
    base: "/universities",
    getUniversityById: (universityId) => `/universities/${universityId}`,
  },
  campaigns: {
    base: "/campaigns",
    getCampaignById: (campaignId) => `/campaigns/${campaignId}`,
    updateCampaignStateById: (campaignId, stateId) =>
      `/campaigns/${campaignId}/states/${stateId}`,
    getCampaignStoresById: (campaignId) => `/campaigns/${campaignId}/stores`,
    getCampaignCampusById: (campaignId) => `/campaigns/${campaignId}/campuses`,
    getCampaignMajorById: (campaignId) => `/campaigns/${campaignId}/majors`,
    getCampaignVoucherById: (campaignId) => `/campaigns/${campaignId}/details`,
    getCampaignVoucherDetailsById: (campaignId, voucherId) =>
      `/campaigns/${campaignId}/details/${voucherId}`,
    getCampaignActivityById: (campaignId) =>
      `/campaigns/${campaignId}/activities`,
  },
  staffs: {
    base: "/staffs",
    getStaffById: (staffId) => `/staffs/${staffId}`,
    getTitlesStaff: (staffId) => `/staffs/${staffId}/title`,
    getDataColumnChartStaff: (staffId) => `/staffs/${staffId}/column-chart`,
    getBeansStaff: (staffId) => `/staffs/${staffId}/line-chart`,
    getProductRanking: (staffId) => `/staffs/${staffId}/product-ranking`,
    getStudentRankingByStaffId: (staffId) =>
      `/staffs/${staffId}/student-ranking`,
  },
  areas: {
    base: "/areas",
    getAreaById: (areaId) => `/areas/${areaId}`,
  },
  vouchers: {
    base: "/vouchers",
    getVoucherById: (voucherId) => `/vouchers/${voucherId}`,
  },
  stores: {
    base: "/stores",
    getStoreById: (storeId) => `/stores/${storeId}`,
  },
  voucherItems: {
    base: "/voucher-items",
    getVoucherItemById: (voucherItemId) => `/voucher-items/${voucherItemId}`,
    template: "/voucher-items/template",
  },
};
