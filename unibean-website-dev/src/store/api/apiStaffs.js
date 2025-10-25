import toast from "react-hot-toast";
import { staffsServices } from "../../services/staffs.service";

export async function getStaffs({
  state,
  sort,
  search,
  page,
  limit,
  stationsFilterValue,
}) {
  try {
    const params = {
      state: state,
      sort: sort,
      search,
      page: page,
      limit: limit,
      stationIds:
        stationsFilterValue && stationsFilterValue.length > 0 ? {} : undefined,
    };

    if (stationsFilterValue && Array.isArray(stationsFilterValue)) {
      stationsFilterValue.forEach((stationId, index) => {
        params.stationIds[index] = stationId;
      });
    }

    const response = await staffsServices.getStaffs(params);
    return response.data;
  } catch (error) {
    if (error.response.status === 500) {
      toast.error(error.response.statusText);
    } else {
      toast.error(error.response.data);
    }
  }
}

export async function getStaffById(staffId) {
  try {
    const response = await staffsServices.getStaffById(staffId);
    return response.data;
  } catch (error) {
    if (error.response.status === 500) {
      toast.error(error.response.statusText);
    } else {
      toast.error(error.response.data);
    }
  }
}

export async function createStaff(staffData, navigate) {
  const formData = new FormData();
  formData.append("UserName", staffData.userName);
  formData.append("Password", staffData.password);
  formData.append("FullName", staffData.fullName);
  formData.append("Phone", staffData.phone);
  formData.append("Email", staffData.email);
  formData.append("Avatar", staffData.avatar);
  formData.append("Description", staffData.description);
  formData.append("State", true);
  formData.append("StationId", staffData.stationId);
  try {
    const response = await staffsServices.createStaff({ params: formData });
    if (response.status === 201) {
      navigate("/staffs");
      toast.success("Tạo nhân viên thành công");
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

export async function updateStaff(staffId, staffData) {
  const stateValue = staffData.state !== undefined ? staffData.state : true;

  const formData = new FormData();
  formData.append("StationId", staffData.stationId);
  formData.append("FullName", staffData.fullName);
  formData.append("Avatar", staffData.image);
  formData.append("Description", staffData.description);
  formData.append("State", stateValue);

  try {
    const response = await staffsServices.updateStaffById({
      staffId: staffId,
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
  }
}

export async function deleteStaff(staffId) {
  try {
    const response = await staffsServices.deleteStaffById({ staffId });
    if (response.status === 204) {
      toast.success("Xóa nhân viên thành công");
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
