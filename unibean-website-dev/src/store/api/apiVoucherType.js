import toast from "react-hot-toast";
import { voucherTypeServices } from "../../services/voucher-type.service";

export async function getVoucherType({ page, limit, sortBy, search }) {
  try {
    const response = await voucherTypeServices.getVoucherType({
      page,
      limit: Number(limit),
      sort: sortBy,
      search,
    });

    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getVouchersTypeFilter() {
  try {
    const response = await voucherTypeServices.getVouchersTypeFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
      state: "true",
    });
    return response.data;
  } catch (error) {
    throw new Error("Voucher Type could not be loaded");
  }
}

export async function getVoucherTypeById(voucherTypeId) {
  try {
    const response = await voucherTypeServices.getVoucherTypeById(
      voucherTypeId
    );
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải loại khuyến mãi");
  }
}

export async function createEditVoucherType(newVoucherType, id) {
  const stateValue =
    newVoucherType.state !== undefined ? newVoucherType.state : true;

  const formData = new FormData();
  formData.append("TypeName", newVoucherType.typeName);
  formData.append("Image", newVoucherType.image);
  formData.append("Description", newVoucherType.description);
  formData.append("State", stateValue);

  if (!id) {
    try {
      const response = await voucherTypeServices.createVoucherType({
        params: formData,
      });
      return response.data;
    } catch (error) {
      throw new Error("Không thể tạo loại khuyến mãi");
    }
  }

  //B) EDIT
  if (id) {
    try {
      const response = await voucherTypeServices.updateVoucherTypeById({
        voucherTypeId: id,
        params: formData,
      });
      return response.data;
    } catch (error) {
      throw new Error("Không thể cập nhật loại khuyến mãi");
    }
  }
}

export async function deleteVoucherTypeById(voucherTypeId) {
  try {
    const response = await voucherTypeServices.deleteVoucherTypeById({
      voucherTypeId,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Không thể xóa loại khuyến mãi");
    }
  }
}

export async function getVoucherTypeFilter() {
  try {
    const response = await voucherTypeServices.getVoucherTypeFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
    });
    return response.data.result;
  } catch (error) {
    throw new Error("Voucher Type could not be loaded");
  }
}
