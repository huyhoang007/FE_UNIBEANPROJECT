import toast from "react-hot-toast";
import { universitiesServices } from "../../services/universities.service";

export async function getUniversities({ page, limit, sortBy, search, state }) {
  try {
    const response = await universitiesServices.getUniversities({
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

export async function getUniversityById(universityId) {
  try {
    const response = await universitiesServices.getUniversityById(universityId);
    return response.data;
  } catch (error) {
    if (error.response.status === 500) {
      toast.error(error.response.statusText);
    } else {
      toast.error(error.response.data);
    }
  }
}

export async function getUniversitiesFilter() {
  try {
    const response = await universitiesServices.getUniversitiesFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
      state: "true",
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải trường đại học");
  }
}

export async function createEditUniversity(universityData, universityId) {
  const stateValue =
    universityData.state !== undefined ? universityData.state : true;

  const formData = new FormData();
  formData.append("UniversityName", universityData.universityName);
  formData.append("Phone", universityData.phone);
  formData.append("Email", universityData.email);
  formData.append("Link", universityData.link);
  formData.append("Image", universityData.image);
  formData.append("Description", universityData.description);
  formData.append("State", stateValue);

  if (!universityId) {
    try {
      const response = await universitiesServices.createUniversity({
        params: formData,
      });
      if (response.status === 201) {
        toast.success("Tạo trường đại học thành công");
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
  if (universityId) {
    try {
      const response = await universitiesServices.updateUniversityById({
        universityId: universityId,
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

export async function deleteUniversity(universityId) {
  try {
    const response = await universitiesServices.deleteUniversityById({
      universityId,
    });
    if (response.status === 204) {
      toast.success("Xóa trường đại học thành công");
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
