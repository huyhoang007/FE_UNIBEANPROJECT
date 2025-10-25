import toast from "react-hot-toast";
import { validationsServices } from "../../services/validations.service";

export async function checkValidationUserName(userName) {
    try {
        const response = await validationsServices.checkUserName({ userName });
        return response.status;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function checkValidationPhone(phone) {
    try {
        const response = await validationsServices.checkPhone({ phone });
        return response.status;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function checkValidationEmail(email) {
    try {
        const response = await validationsServices.checkEmail({ email });
        return response.status;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function checkValidationBrandId(brandId) {
    try {
        const response = await validationsServices.checkBrandId({ brandId });
        return response.status;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function checkValidationCampaignTypeId(typeId) {
    try {
        const response = await validationsServices.checkCampaignTypeId({ typeId });
        return response.status;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function checkValidationCampaignTime(params) {
    try {
        const response = await validationsServices.checkTimeCreateCampaign({ params });
        return response.status;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function checkValidationCampaignMSC(params) {
    try {
        const response = await validationsServices.checkCampaignMSC({ params });
        return response.status;

    } catch (error) {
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

export async function checkValidationCampaignCD(params) {
    try {
        const response = await validationsServices.checkCampaignCD({ params });
        return response.status;

    } catch (error) {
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