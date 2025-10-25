import toast from "react-hot-toast";
import { storesServices } from "../../services/stores.service";

export async function getStores({ state, sort, search, page, limit, brandFilterValue, areasFilterValue }) {
    try {
        const params = {
            state: state,
            sort: sort,
            search,
            page: page,
            limit: limit,
            brandIds: brandFilterValue && brandFilterValue.length > 0 ? {} : undefined,
            areaIds: areasFilterValue && areasFilterValue.length > 0 ? {} : undefined
        };

        if (brandFilterValue) {
            params.brandIds = brandFilterValue;
        }

        if (areasFilterValue && Array.isArray(areasFilterValue)) {
            areasFilterValue.forEach((areaId, index) => {
                params.areaIds[index] = areaId;
            });
        }

        const response = await storesServices.getStores(params);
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

export async function getStoreById(storeId) {
    try {
        const response = await storesServices.getStoreById(storeId);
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

export async function getStoreFilter({ brandsFilterValue }) {
    try {
        const params = {
            sort: "Id,desc",
            page: 1,
            limit: 10000,
            brandIds: brandsFilterValue && brandsFilterValue.length > 0 ? {} : undefined
        };

        if (brandsFilterValue) {
            params.brandIds = brandsFilterValue;
        }

        const response = await storesServices.getStoreFilter(params);
        return response.data.result;

    } catch (error) {
        throw new Error("Stores could not be loaded");
    }
}

export async function createStore(storeData, navigate) {

    const formData = new FormData();
    formData.append('UserName', storeData.userName);
    formData.append('Password', storeData.password);
    formData.append('BrandId', storeData.brandId);
    formData.append('AreaId', storeData.areaId);
    formData.append('StoreName', storeData.storeName);
    formData.append('Phone', storeData.phone);
    formData.append('Email', storeData.email);
    formData.append('Address', storeData.address);
    formData.append('Avatar', storeData.avatar);
    formData.append('OpeningHours', storeData.openingHours);
    formData.append('ClosingHours', storeData.closingHours);
    formData.append('Description', storeData.description);
    formData.append('State', true);

    try {
        const response = await storesServices.createStore({ params: formData });
        if (response.status === 201) {
            toast.success("Tạo cửa hàng thành công");
            navigate('/stores');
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

export async function updateStore(storeData, storeId) {
    const stateValue = storeData.state !== undefined ? storeData.state : true;

    const formData = new FormData();
    formData.append("AreaId", storeData.areaId);
    formData.append("StoreName", storeData.storeName);
    formData.append("Address", storeData.address);
    formData.append("Avatar", storeData.avatar);
    formData.append("OpeningHours", storeData.openingHours);
    formData.append("ClosingHours", storeData.closingHours);
    formData.append("Description", storeData.description);
    formData.append("State", stateValue);

    try {
        const response = await storesServices.updateStoreById({
            storeId: storeId,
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
        throw new Error("Không thể cập nhật cửa hàng");
    }
}

export async function deleteStore(storeId) {
    try {
        const response = await storesServices.deleteStoreById({ storeId });
        if (response.status === 204) {
            toast.success("Xóa cửa hàng thành công");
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