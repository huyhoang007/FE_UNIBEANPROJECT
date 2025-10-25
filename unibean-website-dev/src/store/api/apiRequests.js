import toast from "react-hot-toast";
import { requestsServices } from "../../services/requests.service";

export async function getRequests({ state, sort, search, page, limit, brandsFilterValue }) {
    try {
        const params = {
            state: state,
            sort: sort,
            search,
            page: page,
            limit: limit,
            brandIds: brandsFilterValue && brandsFilterValue.length > 0 ? {} : undefined
        };

        if (brandsFilterValue && Array.isArray(brandsFilterValue)) {
            brandsFilterValue.forEach((brandId, index) => {
                params.brandIds[index] = brandId;
            });
        }

        const response = await requestsServices.getRequests(params);
        return response.data;

    } catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            toast.error(error.response.data);
        }
    }
}

export async function getRequestById(requestId) {
    try {
        return await requestsServices.getRequestById(requestId);
    } catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            toast.error(error.response.data);
        }
    }
}

export async function createRequestByAdminId(adminId, params) {
    try {
        const response = await requestsServices.createRequestByAdminId(adminId, { params });
        if (response.status === 201) {
            toast.success("Tạo yêu cầu thành công");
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
