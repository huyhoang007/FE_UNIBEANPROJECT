import toast from "react-hot-toast";
import { brandsServices } from "../../services/brands.service";

export async function getBrandFilter() {
  try {
    const response = await brandsServices.getBrandFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
    });
    return response.data.result;
  } catch (error) {
    throw new Error("Brands could not be loaded");
  }
}

export async function getBrands({ page, limit, sortBy, search, state }) {
  try {
    const response = await brandsServices.getBrands({
      page,
      limit: Number(limit),
      sort: sortBy,
      search,
      state,
    });
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getBrandById(brandId) {
  try {
    const response = await brandsServices.getBrandById(brandId);
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin thương hiệu");
  }
}

export async function getCampaignsByBrandId(brandId, { sortBy, page, limit }) {
  try {
    const response = await brandsServices.getCampaignsByBrandId(brandId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin danh sách chiến dịch");
  }
}

export async function getHistoriesByBrandId(
  brandId,
  { sortBy, page, limit, search }
) {
  try {
    const response = await brandsServices.getHistoriesByBrandId(brandId, {
      sort: sortBy,
      page,
      limit,
      search,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin danh sách lịch sử");
  }
}

export async function getStoresByBrandId(brandId, { sortBy, page, limit }) {
  try {
    const response = await brandsServices.getStoresByBrandId(brandId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin danh sách cửa hàng");
  }
}

export async function getVouchersByBrandId(brandId, { sortBy, page, limit }) {
  try {
    const response = await brandsServices.getVouchersByBrandId(brandId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin danh sách voucher");
  }
}

export async function createEditBrand(newBrand, id) {
  const stateValue = newBrand.state !== undefined ? newBrand.state : true;

  const formData = new FormData();
  formData.append("BrandName", newBrand.brandName);
  formData.append("Acronym", newBrand.acronym);
  formData.append("UserName", newBrand.userName);
  formData.append("Password", newBrand.password);
  formData.append("Address", newBrand.address);
  formData.append("Logo", newBrand.logo);
  formData.append("CoverPhoto", newBrand.coverPhoto);
  formData.append("OpeningHours", newBrand.openingHours);
  formData.append("ClosingHours", newBrand.closingHours);
  formData.append("Phone", newBrand.phone);
  formData.append("Email", newBrand.email);
  formData.append("Description", newBrand.description);
  formData.append("State", stateValue);

  if (!id) {
    try {
      const response = await brandsServices.createBrand({
        params: formData,
      });
      return response.data;
    } catch (error) {
      if (error.response && Array.isArray(error.response.data)) {
        if (error.response.data.includes("Email đã được sử dụng")) {
          throw new Error("Email đã được sử dụng");
        }

        if (error.response.data.includes("Tên đăng nhập đã được sử dụng")) {
          throw new Error("Tên đăng nhập đã được sử dụng");
        }

        if (error.response.data.includes("Số điện thoại đã được sử dụng")) {
          throw new Error("Số điện thoại đã được sử dụng");
        }
      }

      throw new Error("Không thể tạo thương hiệu");
    }
  }

  //B) EDIT
  if (id) {
    try {
      const response = await brandsServices.updateBrandById({
        brandId: id,
        params: formData,
      });
      return response.data;
    } catch (error) {
      throw new Error("Không thể cập nhật thương hiệu");
    }
  }
}

export async function deleteBrandById(brandId) {
  try {
    const response = await brandsServices.deleteBrandById({
      brandId,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Thương hiệu xóa thất bại");
    }
  }
}
