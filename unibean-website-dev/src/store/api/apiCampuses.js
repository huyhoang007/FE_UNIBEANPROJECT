import toast from "react-hot-toast";
import { campusesServices } from "../../services/campuses.service";

export async function getCampuses({ page, limit, sortBy, search, state }) {
  try {
    const response = await campusesServices.getCampuses({
      page,
      limit: Number(limit),
      sort: sortBy,
      search,
      state,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải trường đại học");
  }
}

export async function getCampusById(campusId) {
  try {
    const response = await campusesServices.getCampusById(campusId);
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải trường đại học");
  }
}

export async function getCampusesFilter(universityIds) {
  try {
    const response = await campusesServices.getCampusesFilter({
      sort: "Id,desc",
      page: 1,
      limit: 1000,
      state: "true",
      universityIds,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải trường đại học");
  }
}

export async function getCampusUniversityById({
  state,
  sort,
  search,
  page,
  limit,
  universitiesFilterValue,
  areasFilterValue,
}) {
  try {
    const params = {
      state: state,
      sort: sort,
      search,
      page: page,
      limit: limit,
      universityIds:
        universitiesFilterValue && universitiesFilterValue.length > 0
          ? {}
          : undefined,
      areaIds: areasFilterValue && areasFilterValue.length > 0 ? {} : undefined,
    };

    if (universitiesFilterValue) {
      params.universityIds = universitiesFilterValue;
    }

    if (areasFilterValue && Array.isArray(areasFilterValue)) {
      areasFilterValue.forEach((areaId, index) => {
        params.areaIds[index] = areaId;
      });
    }

    const response = await campusesServices.getCampusesUniversity(params);
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function createEditCampus(
  campusData,
  campusId,
  navigate,
  universityId
) {
  const stateValue = campusData.state !== undefined ? campusData.state : true;

  const formData = new FormData();
  formData.append("UniversityId", campusData.universityId);
  formData.append("AreaId", campusData.areaId);
  formData.append("CampusName", campusData.campusName);
  formData.append("OpeningHours", campusData.openingHours);
  formData.append("ClosingHours", campusData.closingHours);
  formData.append("Address", campusData.address);
  formData.append("Phone", campusData.phone);
  formData.append("Email", campusData.email);
  formData.append("Link", campusData.link);
  formData.append("Image", campusData.image);
  formData.append("Description", campusData.description);
  formData.append("State", stateValue);

  if (!campusId) {
    try {
      const response = await campusesServices.createCampus({
        params: formData,
      });
      if (response.status === 201) {
        navigate(`/universities/${universityId}`);
        toast.success("Tạo cơ sở thành công");
      }
      return response.data;
    } catch (error) {
      if (error.response.status === 500) {
        toast.error(error.response.statusText);
      } else {
        if (Array.isArray(error.response.data)) {
          error.response.data.map((err) => {
            toast.error(err);
          });
        } else {
          toast.error(error.response.data);
        }
      }
    }
  }

  //B) EDIT
  if (campusId) {
    try {
      const response = await campusesServices.updateCampusById({
        campusId: campusId,
        params: formData,
      });
      if (response.status === 200) {
        toast.success("Cập nhật thông tin thành công");
      }
      return response.data;
    } catch (error) {
      if (error.response.status === 500) {
        toast.error(error.response.statusText);
      } else {
        if (Array.isArray(error.response.data)) {
          error.response.data.map((err) => {
            toast.error(err);
          });
        } else {
          toast.error(error.response.data);
        }
      }
      throw new Error("Không thể cập nhật cơ sở");
    }
  }
}

export async function deleteCampus(campusId) {
  try {
    const response = await campusesServices.deleteCampusById({ campusId });
    if (response.status === 204) {
      toast.success("Xóa cơ sở thành công");
    }
    return response.data;
  } catch (error) {
    if (error.response.status === 500) {
      toast.error(error.response.statusText);
    } else {
      toast.error(error.response.data);
    }
  }
}

export async function getCampaignCampusFilter({ areasFilterValue }) {
  try {
    const params = {
      sort: "Id,desc",
      page: 1,
      limit: 10000,
      areaIds: areasFilterValue && areasFilterValue.length > 0 ? {} : undefined,
    };

    if (areasFilterValue && Array.isArray(areasFilterValue)) {
      areasFilterValue.forEach((areaId, index) => {
        params.areaIds[index] = areaId;
      });
    }

    const response = await campusesServices.getCampaignCampusFilter(params);
    return response.data.result;
  } catch (error) {
    throw new Error("Campuses could not be loaded");
  }
}
