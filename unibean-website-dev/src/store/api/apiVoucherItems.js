import toast from "react-hot-toast";
import { voucherItemsServices } from "../../services/voucher-items.service";

export async function getVoucherItems({
  state,
  sort,
  search,
  page,
  limit,
  campaignFilterValue,
  campaignItemsFilterValue,
  isLocked,
  isBought,
  isUsed,
}) {
  try {
    const params = {
      state: state,
      sort: sort,
      search,
      page: page,
      limit: limit,
      campaignIds:
        campaignFilterValue && campaignFilterValue.length > 0 ? {} : undefined,
      campaignDetailIds:
        campaignItemsFilterValue && campaignItemsFilterValue.length > 0
          ? {}
          : undefined,
      isLocked: isLocked,
      isBought: isBought,
      isUsed: isUsed,
    };

    if (campaignFilterValue) {
      params.campaignIds = campaignFilterValue;
    }

    if (campaignItemsFilterValue && Array.isArray(campaignItemsFilterValue)) {
      campaignItemsFilterValue.forEach((detailId, index) => {
        params.campaignDetailIds[index] = detailId;
      });
    }

    const response = await voucherItemsServices.getVoucherItems(params);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getVoucherItemsByBrandId({
  page,
  limit,
  sortBy,
  search,
  state,
  brandIds,
}) {
  try {
    const response = await voucherItemsServices.getVoucherItemsByBrandId({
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

export async function getVoucherItemTemplateUrl() {
  try {
    const response = await voucherItemsServices.getVoucherItemTemplateUrl();

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Template_Unibean.xlsx`);
    link.click();

    return response.data;
  } catch (error) {
    toast.error("Failed to fetch voucher-item template URL");
    throw new Error("Failed to fetch voucher-item template URL");
  }
}

export async function getVoucherItemById(voucherItemId) {
  try {
    const response = await voucherItemsServices.getVoucherItemById(
      voucherItemId
    );
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function createEditVoucherItem(newVoucherItem, id) {
  if (!id) {
    try {
      const response = await voucherItemsServices.createVoucherItem({
        params: newVoucherItem,
      });

      const contentDisposition = response.headers.get("content-disposition");
      let filename = null;

      if (contentDisposition) {
        const matches = contentDisposition.match(
          /filename\*?=['"]?(?:UTF-\d['"]*)?([^;\r\n"']*)['"]?/i
        );
        if (matches && matches.length > 1) {
          filename = matches[1];
        }
      }

      return {
        filename: filename,
        responseData: response.data,
      };
    } catch (error) {
      throw new Error("Không thể tạo phiếu ưu đãi");
    }
  }
}

export async function createEditVoucherItemTemplate(newVoucherItem, id) {
  const formData = new FormData();
  formData.append("VoucherId", newVoucherItem.voucherId);
  formData.append("Template", newVoucherItem.template);
  formData.append("Description", newVoucherItem.description);

  try {
    const response = await voucherItemsServices.createVoucherItemTemplate({
      params: formData,
    });

    const contentDisposition = response.headers.get("content-disposition");
    let filename = null;

    if (contentDisposition) {
      const matches = contentDisposition.match(
        /filename\*?=['"]?(?:UTF-\d['"]*)?([^;\r\n"']*)['"]?/i
      );
      if (matches && matches.length > 1) {
        filename = matches[1];
      }
    }

    return {
      filename: filename,
      responseData: response.data,
    };
  } catch (error) {
    if (
      error.response &&
      error.response.status === 400 &&
      error.response.data instanceof Blob
    ) {
      const apiErrorMessage = error.response.data;
      // Parse Blob data to extract error message
      const blobData = await apiErrorMessage;
      const reader = new FileReader();
      reader.readAsText(blobData);
      await new Promise((resolve) => {
        reader.onload = () => resolve();
      });
      const errorMessage = reader.result || "Mẫu tạo khuyến mãi không hợp lệ";
      throw new Error(errorMessage);
    } else {
      throw new Error("Không thể tạo phiếu ưu đãi");
    }
  }
}

export async function deleteVoucherItemById(voucherItemId) {
  try {
    const response = await voucherItemsServices.deleteVoucherItemById({
      voucherItemId,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Phiếu ưu đãi xóa thất bại");
    }
  }
}
