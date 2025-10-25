import toast from "react-hot-toast";
import { stationsServices } from "../../services/stations.service";

export async function getStations({ page, limit, sortBy, search, stateIds }) {
  try {
    const response = await stationsServices.getStations({
      page,
      limit: Number(limit),
      sort: sortBy,
      search,
      stateIds,
    });
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getStationById(stationId) {
  try {
    const response = await stationsServices.getStationById(stationId);
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin trạm");
  }
}

export async function createEditStation(newStation, id) {
  const stateValue = newStation.state !== undefined ? newStation.state : 1;

  const formData = new FormData();
  formData.append("StationName", newStation.stationName);
  formData.append("Address", newStation.address);
  formData.append("Image", newStation.image);
  formData.append("OpeningHours", newStation.openingHours);
  formData.append("ClosingHours", newStation.closingHours);
  formData.append("Phone", newStation.phone);
  formData.append("Email", newStation.email);
  formData.append("Description", newStation.description);
  formData.append("State", stateValue);

  if (!id) {
    try {
      const response = await stationsServices.createStation({
        params: formData,
      });
      return response.data;
    } catch (error) {
      throw new Error("Không thể tạo trạm");
    }
  }

  //B) EDIT
  if (id) {
    try {
      const response = await stationsServices.updateStationById({
        stationId: id,
        params: formData,
      });
      return response.data;
    } catch (error) {
      throw new Error("Không thể cập nhật trạm");
    }
  }
}

export async function deleteStationById(stationId) {
  try {
    const response = await stationsServices.deleteStationById({
      stationId,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Trạm nhận hàng xóa thất bại");
    }
  }
}

export async function getStationFilter() {
  try {
    const response = await stationsServices.getStationFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
    });
    return response.data.result;
  } catch (error) {
    throw new Error("Stations could not be loaded");
  }
}

export async function updateStationState(stationId, stateId) {
  try {
    const response = await stationsServices.updateStationState({
      stationId,
      stateId,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Không thể cập nhật trạng thái trạng nhận hàng");
    }
  }
}
