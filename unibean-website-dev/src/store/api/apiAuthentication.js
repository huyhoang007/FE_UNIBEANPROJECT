import toast from "react-hot-toast";
import { authenticationServices } from "../../services/authentication.service";
import storageService from "../../services/storageService";

export async function login(params) {
    try {
        return await authenticationServices.login({ params });
    } catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            toast.error(error.response.data);
        }
    }
}

export async function loginGoogle(params) {
    try {
        return await authenticationServices.loginWithGoogle({ params });
    } catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            toast.error(error.response.data);
        }
    }
}

export async function register(newBrand, navigate) {

    const formData = new FormData();
    formData.append("BrandName", newBrand.brandName);
    formData.append("Acronym", newBrand.acronym);
    formData.append("UserName", newBrand.userName);
    formData.append("Password", newBrand.password);
    formData.append("PasswordConfirmed", newBrand.passwordConfirmed);
    formData.append("Phone", newBrand.phone);
    formData.append("HashCode", newBrand.hashCode);
    formData.append("VerificationCode", newBrand.verificationCode);
    formData.append("Email", newBrand.email);
    formData.append("Address", newBrand.address);
    formData.append("Logo", newBrand.logo);
    formData.append("CoverPhoto", newBrand.coverPhoto);
    formData.append("Link", newBrand.link);
    formData.append("OpeningHours", newBrand.openingHours);
    formData.append("ClosingHours", newBrand.closingHours);
    formData.append("Description", newBrand.description);
    formData.append("State", true);

    try {
        const response = await authenticationServices.registerBrand({
            params: formData,
        });
        if (response.status === 201) {
            storageService.removeFormRegister();
            navigate(`/sign-in`);
            toast.success("Đăng kí tài khoản thành công");
        }
        return response.data;
    } catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            if (Array.isArray(error.response.data)) {
                error.response.data.map((err) => {
                    toast.error(err);
                })
            }
            else {
                toast.error(error.response.data);
            }
        }
    }
}

export async function sendVerificationCode({ email }) {
    try {
        const params = {
            email: email
        }
        const response = await authenticationServices.sendVerification(params);
        return response;
    } catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            toast.error(error.response.data);
        }
    }
}
