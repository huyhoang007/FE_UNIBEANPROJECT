import toast from "react-hot-toast";
import { campaignsServices } from "../../services/campaigns.service";
import storageService from "../../services/storageService";

export async function getCampaigns({ sort, search, page, limit,
    brandIds, campaignTypeIds, statesFilterValue }) {
    try {
        const role = storageService.getRoleLogin();
        const brandId = storageService.getLoginId();
        const params = {
            sort: sort,
            search,
            page: page,
            limit: limit,
            brandIds: brandIds && brandIds.length > 0 ? {} : undefined,
            typeIds: campaignTypeIds && campaignTypeIds.length > 0 ? {} : undefined,
            stateIds: statesFilterValue && statesFilterValue.length > 0 ? {} : undefined
        };

        if (brandIds && Array.isArray(brandIds)) {
            brandIds.forEach((brandId, index) => {
                params.brandIds[index] = brandId;
            });
        }

        if (role === "Brand") {
            params.brandIds = brandId;
        }


        if (campaignTypeIds && Array.isArray(campaignTypeIds)) {
            campaignTypeIds.forEach((campaignTypeId, index) => {
                params.typeIds[index] = campaignTypeId;
            });
        }

        if (statesFilterValue && Array.isArray(statesFilterValue)) {
            statesFilterValue.forEach((stateId, index) => {
                params.stateIds[index] = stateId;
            });
        }
        else {
            params.stateIds = statesFilterValue;
        }

        const response = await campaignsServices.getCampaigns(params);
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

export async function getCampaignById(campaignId) {
    try {
        const response = await campaignsServices.getCampaignById(campaignId);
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

export async function updateCampaignState(campaignId, stateId, reason) {
    try {
        const response = await campaignsServices.updateCampaignStateById(campaignId, stateId, reason);
        if (response.status === 200) {
            toast.success("Cập nhật trạng thái thành công");
        }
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

export async function getCampaignStoreById(campaignId, { state, sort, search, page, limit,
    brandsFilterValue, areasFilterValue }) {
    try {
        const params = {
            state: state,
            sort: sort,
            search,
            page: page,
            limit: limit,
            brandIds: brandsFilterValue && brandsFilterValue.length > 0 ? {} : undefined,
            areaIds: areasFilterValue && areasFilterValue.length > 0 ? {} : undefined
        };

        if (brandsFilterValue && Array.isArray(brandsFilterValue)) {
            brandsFilterValue.forEach((brandId, index) => {
                params.brandIds[index] = brandId;
            });
        }

        if (areasFilterValue && Array.isArray(areasFilterValue)) {
            areasFilterValue.forEach((areaId, index) => {
                params.areaIds[index] = areaId;
            });
        }

        const response = await campaignsServices.getCampaignStoreByCampaignId(campaignId, params);
        return response.data;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function getCampaignCampusById(campaignId, { state, sort, search, page, limit,
    universitiesFilterValue, areasFilterValue }) {
    try {
        const params = {
            state: state,
            sort: sort,
            search,
            page: page,
            limit: limit,
            universityIds: universitiesFilterValue && universitiesFilterValue.length > 0 ? {} : undefined,
            areaIds: areasFilterValue && areasFilterValue.length > 0 ? {} : undefined
        };

        if (universitiesFilterValue && Array.isArray(universitiesFilterValue)) {
            universitiesFilterValue.forEach((universityId, index) => {
                params.universityIds[index] = universityId;
            });
        }

        if (areasFilterValue && Array.isArray(areasFilterValue)) {
            areasFilterValue.forEach((areaId, index) => {
                params.areaIds[index] = areaId;
            });
        }

        const response = await campaignsServices.getCampaignCampusByCampaignId(campaignId, params);
        return response.data;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function getCampaignMajorById(campaignId, { state, sort, search, page, limit }) {
    try {
        const params = {
            state: state,
            sort: sort,
            search,
            page: page,
            limit: limit
        };

        const response = await campaignsServices.getCampaignMajorByCampaignId(campaignId, params);
        return response.data;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function getCampaignActivityById(campaignId, { search, page, limit, statesFilterValue }) {
    try {
        const params = {
            sort: "Id,desc",
            search,
            page: page,
            limit: limit,
            stateIds: statesFilterValue && statesFilterValue.length > 0 ? {} : undefined
        };

        if (statesFilterValue) {
            params.stateIds = statesFilterValue;
        }

        const response = await campaignsServices.getCampaignActivityByCampaignId(campaignId, params);
        return response.data;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function getCampaignVoucherById(campaignId, { state, sort, search, page, limit, voucherTypesFilterValue }) {
    try {
        const params = {
            state: state,
            sort: sort,
            search,
            page: page,
            limit: limit,
            typeIds: voucherTypesFilterValue && voucherTypesFilterValue.length > 0 ? {} : undefined
        };

        const response = await campaignsServices.getCampaignVoucherByCampaignId(campaignId, params);
        return response.data;

    } catch (error) {
        toast.error(error.response.data);
    }
}

export async function getCampaignVoucherDetailsById(campaignId, voucherId) {
    try {
        const response = await campaignsServices.getCampaignVoucherDetails(campaignId, voucherId);
        return response.data;
    } catch (error) {
        console.log(error.response.data);
    }
}

export async function createCampaign(campaignData, navigate) {
    const formData = new FormData();
    formData.append("BrandId", campaignData.brandId);
    formData.append("TypeId", campaignData.typeId);
    formData.append("CampaignName", campaignData.campaignName);
    formData.append("Image", campaignData.image);
    formData.append("Condition", campaignData.condition);
    formData.append("Link", campaignData.link);
    formData.append("StartOn", campaignData.startOn);
    formData.append("EndOn", campaignData.endOn);
    formData.append("Cost", campaignData.cost);
    formData.append("Description", campaignData.description);

    if (campaignData.campaignMajors && Array.isArray(campaignData.campaignMajors)) {
        campaignData.campaignMajors.forEach((major, index) => {
            const json = JSON.stringify(major);
            formData.append(`CampaignMajors`, json);
        });
    }

    if (campaignData.campaignStores && Array.isArray(campaignData.campaignStores)) {
        campaignData.campaignStores.forEach((store, index) => {
            const json = JSON.stringify(store);
            formData.append(`CampaignStores`, json);
        });
    }

    if (campaignData.campaignCampuses && Array.isArray(campaignData.campaignCampuses)) {
        campaignData.campaignCampuses.forEach((campus, index) => {
            const json = JSON.stringify(campus);
            formData.append(`CampaignCampuses`, json);
        });
    }

    if (campaignData.campaignDetails && Array.isArray(campaignData.campaignDetails)) {
        campaignData.campaignDetails.forEach((voucher, index) => {
            const json = JSON.stringify(voucher);
            formData.append(`CampaignDetails`, json);
        });
    }

    try {
        const response = await campaignsServices.createCampaign({ params: formData });
        if (response.status === 201) {
            navigate('/campaigns');
            toast.success("Tạo chiến dịch thành công");
        }
        return response.data;
    }
    catch (error) {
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

export async function updateCampaign(campaignData, campaignId) {

    const formData = new FormData();
    formData.append("TypeId", campaignData.typeId);
    formData.append("CampaignName", campaignData.campaignName);
    formData.append("Image", campaignData.image);
    formData.append("Condition", campaignData.condition);
    formData.append("Link", campaignData.link);
    formData.append("Description", campaignData.description);

    try {
        const response = await campaignsServices.updateCampaignById({
            campaignId: campaignId,
            params: formData
        });
        if (response.status === 200) {
            toast.success("Cập nhật thông tin thành công");
        }
        return response.data;
    }
    catch (error) {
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
        throw new Error("Không thể cập nhật chiến dịch");
    }
}

export async function deleteCampaign(campaignId) {
    try {
        const response = await campaignsServices.deleteCampaignById({ campaignId });
        if (response.status === 204) {
            toast.success("Xóa chiến dịch thành công");
        }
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


