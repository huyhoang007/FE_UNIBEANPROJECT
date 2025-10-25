import { apiEndPoints } from "./api-endpoints.service";
import axiosClient from "./axiosClient";
import { removeUndefinedProps } from "../utils/remove-undefined-key-object";

export const studentsServices = {
  getStudentFilter: ({ sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.students.base, {
      params,
    });
  },
  getStudents: ({
    sort,
    search,
    page,
    limit,
    stateIds,
    majorIds,
    campusIds,
    universityIds,
  }) => {
    const rawParams = {
      sort,
      search: search ? search : undefined,
      page,
      limit,
      stateIds,
      majorIds,
      campusIds,
      universityIds,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(apiEndPoints.students.base, {
      params,
    });
  },
  getStudentById: (studentId) => {
    return axiosClient.get(apiEndPoints.students.getStudentById(studentId));
  },

  getOrdersByStudentId: (studentId, { sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(
      apiEndPoints.students.getOrdersByStudentId(studentId),
      {
        params,
      }
    );
  },

  getHistoriesByStudentId: (studentId, { sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(
      apiEndPoints.students.getHistoriesByStudentId(studentId),
      {
        params,
      }
    );
  },

  getChallengesByStudentId: (studentId, { sort, page, limit, isCompleted }) => {
    const rawParams = {
      sort,
      page,
      limit,
      isCompleted,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(
      apiEndPoints.students.getChallengesByStudentId(studentId),
      {
        params,
      }
    );
  },

  getWishlistsByStudentId: (studentId, { sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(
      apiEndPoints.students.getWishlistsByStudentId(studentId),
      {
        params,
      }
    );
  },
  getVouchersByStudentId: (studentId, { sort, page, limit }) => {
    const rawParams = {
      sort,
      page,
      limit,
    };
    const params = removeUndefinedProps(rawParams);
    return axiosClient.get(
      apiEndPoints.students.getVouchersByStudentId(studentId),
      {
        params,
      }
    );
  },

  updateStudentById: ({ studentId, params }) => {
    return axiosClient.put(
      `${apiEndPoints.students.base}/${studentId}`,
      params
    );
  },

  createStudent: ({ params }) => {
    return axiosClient.post(`${apiEndPoints.students.base}`, params);
  },

  deleteStudentById: ({ studentId }) => {
    return axiosClient.delete(`${apiEndPoints.students.base}/${studentId}`);
  },

  updateStudentState: ({ studentId, stateId, reason }) => {
    return axiosClient.put(
      apiEndPoints.students.updateStudentState(studentId, stateId),
      reason ? reason : "",
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  },
};
