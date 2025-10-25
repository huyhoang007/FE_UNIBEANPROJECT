import toast from "react-hot-toast";
import { areasServices } from "../../services/areas.service";

export async function getAreaFilter() {
  try {
    const response = await areasServices.getAreaFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
    });
    return response.data.result;
  } catch (error) {
    throw new Error("Areas could not be loaded");
  }
}

export async function getAreas({ page, limit, sortBy, search }) {
  try {
    const response = await areasServices.getAreas({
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

export async function getAreaById(areaId) {
  try {
    const response = await areasServices.getAreaById(areaId);
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải khu vực");
  }
}

export async function createEditArea(newArea, id) {
  const stateValue = newArea.state !== undefined ? newArea.state : true;

  const formData = new FormData();
  formData.append("AreaName", newArea.areaName);
  formData.append("Image", newArea.image);
  formData.append("Description", newArea.description);
  formData.append("State", stateValue);

  if (!id) {
    try {
      const response = await areasServices.createArea({
        params: formData,
      });
      return response.data;
    } catch (error) {
      throw new Error("Không thể tạo khu vực");
    }
  }

  //B) EDIT
  if (id) {
    try {
      const response = await areasServices.updateAreaById({
        areaId: id,
        params: formData,
      });
      return response.data;
    } catch (error) {
      throw new Error("Không thể cập nhật khu vực");
    }
  }
}

export async function deleteAreaById(areaId) {
  try {
    const response = await areasServices.deleteAreaById({
      areaId,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Không thể xóa khu vực");
    }
  }
}
