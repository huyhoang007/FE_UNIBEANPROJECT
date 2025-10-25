import toast from "react-hot-toast";
import { campaignTypeServices } from "../../services/campaign-type.service";

export async function getCampaignTypes({ page, limit, sortBy, search }) {
  try {
    const response = await campaignTypeServices.getCampaignTypes({
      page,
      limit: Number(limit),
      sort: sortBy,
      search,
    });
    // console.log("getCampaignType", response.data);
    return response.data;
  } catch (error) {
    console.error(error);
    toast.error(error.response.data);
    // throw new Error("Không thể tải thể loại mã chiến dịch");
  }
}

export async function getCampaignTypeById(campaignTypeId) {
  try {
    const response = await campaignTypeServices.getCampaignTypeById(
      campaignTypeId
    );
    // console.log(response);
    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error("Không thể tải thể loại chiến dịch");
  }
}

export async function createEditCampaignType(newCampaignType, id) {
  const stateValue =
    newCampaignType.state !== undefined ? newCampaignType.state : true;

  const formData = new FormData();
  formData.append("TypeName", newCampaignType.typeName);
  formData.append("Image", newCampaignType.image);
  formData.append("Description", newCampaignType.description);
  formData.append("State", stateValue);

  if (!id) {
    try {
      const response = await campaignTypeServices.createCampaignType({
        params: formData,
      });
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error("Không thể tạo loại chiến dịch");
    }
  }

  //B) EDIT
  if (id) {
    try {
      const response = await campaignTypeServices.updateCampaignTypeById({
        campaignTypeId: id,
        params: formData,
      });
      return response.data;
    } catch (error) {
      console.log(error);
      throw new Error("Không thể cập nhật loại chiến dịch");
    }
  }
}

export async function deleteCampaignTypeById(campaignTypeId) {
  try {
    const response = await campaignTypeServices.deleteCampaignTypeById({
      campaignTypeId,
    });
    return response.data;
  } catch (error) {
    // console.error(error);
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Không thể xóa loại chiến dịch");
    }
  }
}

export async function getCampaignTypeFilter() {
  try {
    const response = await campaignTypeServices.getCampaignTypeFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
    });
    return response.data.result;
  } catch (error) {
    console.log(error);
    throw new Error("Campaigns could not be loaded");
  }
}
