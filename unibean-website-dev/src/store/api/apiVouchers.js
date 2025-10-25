import storageService from "../../services/storageService";
import { vouchersServices } from "../../services/vouchers.service";
import toast from "react-hot-toast";

export async function getVoucherFilter({ brandsFilterValue }) {
  try {
    const params = {
      sort: "Id,desc",
      page: 1,
      limit: 10000,
      brandIds:
        brandsFilterValue && brandsFilterValue.length > 0 ? {} : undefined,
    };

    if (brandsFilterValue) {
      params.brandIds = brandsFilterValue;
    }

    const response = await vouchersServices.getVoucherFilter(params);
    return response.data.result;
  } catch (error) {
    throw new Error("Vouchers could not be loaded");
  }
}

export async function getVouchers({
  page,
  limit,
  sortBy,
  search,
  state,
  brandIds,
}) {
  try {
    const response = await vouchersServices.getVouchers({
      page,
      limit: Number(limit),
      sort: sortBy,
      state,
      search,
      brandIds,
    });
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getVouchersFilter({ brandIds }) {
  try {
    const response = await vouchersServices.getVouchersFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
      state: "true",
      brandIds,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải ưu đãi");
  }
}

export async function getVoucherById(voucherId) {
  try {
    const response = await vouchersServices.getVoucherById(voucherId);
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin voucher");
  }
}

export async function getOrdersByVoucherId(voucherId, { sortBy, page, limit }) {
  try {
    const response = await vouchersServices.getOrdersByVoucherId(voucherId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin đơn hàng của voucher");
  }
}

export async function getHistoriesByVoucherId(
  voucherId,
  { sortBy, page, limit }
) {
  try {
    const response = await vouchersServices.getHistoriesByVoucherId(voucherId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải lịch sử giao dịch của voucher");
  }
}

export async function getChallengesByVoucherId(
  voucherId,
  { sortBy, page, limit, isCompleted }
) {
  try {
    const response = await vouchersServices.getChallengesByVoucherId(
      voucherId,
      {
        sort: sortBy,
        page,
        limit,
        isCompleted,
      }
    );
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải danh sách thử thách của voucher");
  }
}

export async function getWishlistsByVoucherId(
  voucherId,
  { sortBy, page, limit }
) {
  try {
    const response = await vouchersServices.getWishlistsByVoucherId(voucherId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải danh sách yêu thích của voucher");
  }
}

export async function createEditVoucher(newVoucher, id) {
  const stateValue = newVoucher.state !== undefined ? newVoucher.state : true;
  const BrandId = storageService.getLoginId();

  const formData = new FormData();
  formData.append("BrandId", BrandId);
  formData.append("TypeId", newVoucher.typeId);
  formData.append("VoucherName", newVoucher.voucherName);

  formData.append("Price", newVoucher.price);
  formData.append("Rate", newVoucher.rate);
  formData.append("Condition", newVoucher.condition);
  formData.append("Image", newVoucher.image);

  formData.append("Description", newVoucher.description);
  formData.append("State", stateValue);

  if (!id) {
    try {
      const response = await vouchersServices.createVoucher({
        params: formData,
      });
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 400) {
        const apiErrorMessage = error.response.data;
        throw new Error(apiErrorMessage);
      } else {
        throw new Error("Không thể tạo ưu đãi");
      }
    }
  }

  // B) EDIT
  if (id) {
    try {
      const response = await vouchersServices.updateVoucherById({
        voucherId: id,
        params: formData,
      });
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 400) {
        const apiErrorMessage = error.response.data;
        throw new Error(apiErrorMessage);
      } else {
        throw new Error("Không thể cập nhật ưu đãi");
      }
    }
  }
}

export async function deleteVoucherById(voucherId) {
  try {
    const response = await vouchersServices.deleteVoucherById({
      voucherId,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Voucher xóa thất bại");
    }
  }
}
