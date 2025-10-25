import toast from "react-hot-toast";
import { activitiesServices } from "../../services/activities.service";

export async function getActivities({ state, sort, search, page, limit, voucherIds, storeIds, typeFilterValue }) {
    try {
        const params = {
            state: state,
            sort: sort,
            search,
            page: page,
            limit: limit,
            voucherIds: voucherIds && voucherIds.length > 0 ? {} : undefined,
            storeIds: storeIds && storeIds.length > 0 ? {} : undefined,
            typeIds: typeFilterValue && typeFilterValue.length > 0 ? {} : undefined
        };

        if (voucherIds && Array.isArray(voucherIds)) {
            voucherIds.forEach((voucherId, index) => {
                params.voucherIds[index] = voucherId;
            });
        }

        if (storeIds && Array.isArray(storeIds)) {
            storeIds.forEach((storeId, index) => {
                params.storeIds[index] = storeId;
            });
        }

        if (typeFilterValue) {
            params.typeIds = typeFilterValue;
        }

        const response = await activitiesServices.getActivities(params);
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

export async function getActivityById(activityId) {
    try {
        const response = await activitiesServices.getActivityById(activityId);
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
