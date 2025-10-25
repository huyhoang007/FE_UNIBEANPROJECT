import toast from "react-hot-toast";
import { adminsServices } from "../../services/admins.service";

export async function getAdmins({ state, sort, search, page, limit }) {
  try {
    const params = {
      state: state,
      sort: sort,
      search,
      page: page,
      limit: limit,
    };

    const response = await adminsServices.getAdmins(params);
    return response.data;
  } catch (error) {
    if (error.response.status === 500) {
      toast.error(error.response.statusText);
    } else {
      toast.error(error.response.data);
    }
  }
}

export async function getAdminById(adminId) {
  try {
    const response = await adminsServices.getAdminById(adminId);
    return response.data;
  } catch (error) {
    if (error.response.status === 500) {
      toast.error(error.response.statusText);
    } else {
      toast.error(error.response.data);
    }
  }
}

export async function getAdminFilter() {
  try {
    const response = await adminsServices.getAdminFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
    });
    return response.data.result;
  } catch (error) {
    throw new Error("Admins could not be loaded");
  }
}

export async function updateAdmin(adminData, adminId) {
  const stateValue = adminData.state !== undefined ? adminData.state : true;

  const formData = new FormData();
  formData.append("FullName", adminData.fullName);
  formData.append("Avatar", adminData.avatar);
  formData.append("Description", adminData.description);
  formData.append("State", stateValue);

  try {
    const response = await adminsServices.updateAdminById({
      adminId: adminId,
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
