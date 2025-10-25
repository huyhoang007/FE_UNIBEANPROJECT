import toast from "react-hot-toast";
import { majorsServices } from "../../services/majors.service"; // Update the import statement

export async function getMajors({ page, limit, sortBy, search, state }) {
  try {
    const response = await majorsServices.getMajors({
      page,
      limit: Number(limit),
      sort: sortBy,
      search,
      state,
    });
    return response.data;
  } catch (error) {
    if (error.response.status === 500) {
      toast.error(error.response.statusText);
    } else {
      toast.error(error.response.data);
    }
  }
}

export async function getMajorById(majorId) {
  try {
    const response = await majorsServices.getMajorById(majorId);
    return response.data;
  } catch (error) {
    if (error.response.status === 500) {
      toast.error(error.response.statusText);
    } else {
      toast.error(error.response.data);
    }
  }
}

export async function getMajorsFilter() {
  try {
    const response = await majorsServices.getMajorsFilter({
      sort: "Id,desc",
      page: 1,
      limit: 1000,
      state: "true",
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải chuyên ngành");
  }
}

export async function createEditMajor(majorData, majorId) {
  const stateValue = majorData.state !== undefined ? majorData.state : true;

  const formData = new FormData();
  formData.append("MajorName", majorData.majorName);
  formData.append("Image", majorData.image);
  formData.append("Description", majorData.description);
  formData.append("State", stateValue);

  if (!majorId) {
    try {
      const response = await majorsServices.createMajor({ params: formData });
      if (response.status === 201) {
        toast.success("Tạo chuyên ngành mới thành công");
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
  if (majorId) {
    try {
      const response = await majorsServices.updateMajorById({
        majorId: majorId,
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
}

export async function deleteMajor(majorId) {
  try {
    const response = await majorsServices.deleteMajorById({ majorId });
    if (response.status === 204) {
      toast.success("Xóa chuyên ngành thành công");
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
