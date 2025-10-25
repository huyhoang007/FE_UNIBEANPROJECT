import { removeUndefinedProps } from "../utils/remove-undefined-key-object";
import { apiEndPoints } from "./api-endpoints.service";
import axiosAuthen from "./axiosAuthen";

export const authenticationServices = {
    login: ({ params }) => {
        return axiosAuthen.post(`${apiEndPoints.authentication.base}`, params);
    },
    loginWithGoogle: ({ params }) => {
        return axiosAuthen.post(`${apiEndPoints.authentication.base}/google`, params);
    },
    registerBrand: ({ params }) => {
        return axiosAuthen.post(`${apiEndPoints.authentication.register()}`, params);
    },
    sendVerification: ({ email }) => {
        return axiosAuthen.post(`${apiEndPoints.authentication.sendVerificationCode(email)}`);
    }
};
