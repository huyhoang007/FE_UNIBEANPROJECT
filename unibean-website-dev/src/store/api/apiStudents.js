import toast from "react-hot-toast";
import { studentsServices } from "../../services/students.service";

export async function getStudentFilter() {
  try {
    const response = await studentsServices.getStudentFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
    });
    return response.data.result;
  } catch (error) {
    throw new Error("Students could not be loaded");
  }
}

export async function getStudents({
  page,
  limit,
  sortBy,
  search,
  stateIds,
  majorIds,
  campusIds,
  universityIds,
}) {
  try {
    const params = {
      page,
      limit: Number(limit),
      sort: sortBy,
      search,
      stateIds,
      majorIds: majorIds && majorIds.length > 0 ? {} : undefined,
      campusIds: campusIds && campusIds.length > 0 ? {} : undefined,
      universityIds: universityIds && universityIds.length > 0 ? {} : undefined,
    };

    if (majorIds && Array.isArray(majorIds)) {
      majorIds.forEach((majorId, index) => {
        params.majorIds[index] = majorId;
      });
    }

    if (campusIds && Array.isArray(campusIds)) {
      campusIds.forEach((campusId, index) => {
        params.campusIds[index] = campusId;
      });
    }

    if (universityIds && Array.isArray(universityIds)) {
      universityIds.forEach((universityId, index) => {
        params.universityIds[index] = universityId;
      });
    }

    const response = await studentsServices.getStudents(params);
    return response.data;
  } catch (error) {
    if (error.response.status === 500) {
      toast.error(error.response.statusText);
    } else {
      toast.error(error.response.data);
    }
  }
}

export async function getStudentById(studentId) {
  try {
    const response = await studentsServices.getStudentById(studentId);
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin sinh viên");
  }
}

export async function getOrdersByStudentId(studentId, { sortBy, page, limit }) {
  try {
    const response = await studentsServices.getOrdersByStudentId(studentId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải thông tin đơn hàng");
  }
}

export async function getHistoriesByStudentId(
  studentId,
  { sortBy, page, limit }
) {
  try {
    const response = await studentsServices.getHistoriesByStudentId(studentId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải lịch sử giao dịch của sinh viên");
  }
}

export async function getChallengesByStudentId(
  studentId,
  { sortBy, page, limit, isCompleted }
) {
  try {
    const response = await studentsServices.getChallengesByStudentId(
      studentId,
      {
        sort: sortBy,
        page,
        limit,
        isCompleted,
      }
    );
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải danh sách thử thách sinh viên tham gia");
  }
}

export async function getWishlistsByStudentId(
  studentId,
  { sortBy, page, limit }
) {
  try {
    const response = await studentsServices.getWishlistsByStudentId(studentId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải danh sách yêu thích");
  }
}

export async function getVouchersByStudentId(
  studentId,
  { sortBy, page, limit }
) {
  try {
    const response = await studentsServices.getVouchersByStudentId(studentId, {
      sort: sortBy,
      page,
      limit,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải danh sách thử thách sinh viên tham gia");
  }
}

export async function createEditStudent(newStudent, id) {
  const stateValue = newStudent.state !== undefined ? newStudent.state : 1;
  const genderValue =
    newStudent.gender === "Male"
      ? 2
      : newStudent.gender === "Female"
      ? 1
      : newStudent.gender;

  const formData = new FormData();
  formData.append("UserName", newStudent.userName);
  formData.append("Password", newStudent.password);
  formData.append("MajorId", newStudent.majorId);
  formData.append("CampusId", newStudent.campusId);
  formData.append("FullName", newStudent.fullName);

  formData.append("Avatar", newStudent.avatar);
  formData.append("StudentCardFront", newStudent.studentCardFront);
  formData.append("StudentCardBack", newStudent.studentCardBack);
  formData.append("Code", newStudent.code);
  formData.append("Gender", genderValue);

  formData.append("Email", newStudent.email);
  formData.append("DateOfBirth", newStudent.dateOfBirth);
  formData.append("Phone", newStudent.phone);
  formData.append("Address", newStudent.address);
  formData.append("Description", newStudent.description);
  formData.append("State", stateValue);

  if (!id) {
    try {
      const response = await studentsServices.createStudent({
        params: formData,
      });
      return response.data;
    } catch (error) {
      if (error.response && Array.isArray(error.response.data)) {
        if (error.response.data.includes("Tên đăng nhập đã được sử dụng")) {
          throw new Error("Tên đăng nhập đã được sử dụng");
        }

        if (error.response.data.includes("Mã sinh viên đã được sử dụng")) {
          throw new Error("Mã sinh viên đã được sử dụng");
        }

        if (error.response.data.includes("Email đã được sử dụng")) {
          throw new Error("Email đã được sử dụng");
        }

        if (error.response.data.includes("Số điện thoại đã được sử dụng")) {
          throw new Error("Số điện thoại đã được sử dụng");
        }
        if (
          error.response.data.includes(
            "Độ tuổi hợp lệ phải lớn hơn 18 và nhỏ hơn 100"
          )
        ) {
          throw new Error("Độ tuổi hợp lệ phải lớn hơn 18 và nhỏ hơn 100");
        }
      }

      throw new Error("Không thể tạo sinh viên");
    }
  }

  // B) EDIT
  if (id) {
    try {
      const response = await studentsServices.updateStudentById({
        studentId: id,
        params: formData,
      });
      return response.data;
    } catch (error) {
      if (error.response && Array.isArray(error.response.data)) {
        if (error.response.data.includes("Cơ sở không hợp lệ")) {
          throw new Error("Cơ sở không hợp lệ");
        }
        if (error.response.data.includes("Chuyên ngành không hợp lệ")) {
          throw new Error("Chuyên ngành không hợp lệ. Vui lòng cập nhật.");
        }
      }
      throw new Error("Không thể cập nhật sinh viên");
    }
  }
}

export async function deleteStudentById(studentId) {
  try {
    const response = await studentsServices.deleteStudentById({
      studentId,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Sinh viên xóa thất bại");
    }
  }
}

export async function updateStudentState(studentId, stateId, reason) {
  try {
    const response = await studentsServices.updateStudentState({
      studentId,
      stateId,
      reason,
    });
    return response.data;
  } catch (error) {
    throw new Error("Không thể cập nhật trạng thái sinh viên");
  }
}
