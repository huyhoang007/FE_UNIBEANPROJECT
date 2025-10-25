import toast from "react-hot-toast";
import { productsServices } from "../../services/products.service";

export async function getProducts({ state, sort, search, page, limit, categoriesFilterValue }) {
    try {
        const params = {
            state: state,
            sort: sort,
            search,
            page: page,
            limit: limit,
            categoryIds: categoriesFilterValue && categoriesFilterValue.length > 0 ? {} : undefined
        };

        if (categoriesFilterValue && Array.isArray(categoriesFilterValue)) {
            categoriesFilterValue.forEach((categoryId, index) => {
                params.categoryIds[index] = categoryId;
            });
        }

        const response = await productsServices.getProducts(params);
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

export async function getProductById(productId) {
    try {
        const response = await productsServices.getProductById(productId);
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

export async function createEditProduct(productData, productId, navigate) {
    const stateValue = productData.state !== undefined ? productData.state : true;

    const formData = new FormData();
    formData.append('ProductName', productData.productName);
    formData.append('Price', productData.price);
    formData.append('Weight', productData.weight);
    formData.append('Quantity', productData.quantity);
    formData.append('Description', productData.description);
    formData.append('CategoryId', productData.categoryId);
    formData.append("State", stateValue);
    
    productData.productImages && productData.productImages.forEach((image, index) => {
        if (image.originFileObj) {
            formData.append('ProductImages', image.originFileObj);
        }
    });

    if (!productId) {
        try {
            const response = await productsServices.createProduct({ params: formData });
            if (response.status === 201) {
                navigate('/products');
                toast.success("Tạo sản phẩm thành công");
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

    //B) EDIT
    if (productId) {
        try {
            const response = await productsServices.updateProductById({
                productId: productId,
                params: formData,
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
            throw new Error("Không thể cập nhật sản phẩm");
        }
    }
}

export async function deleteProduct(productId) {
    try {
        const response = await productsServices.deleteProductById({ productId });
        if (response.status === 204) {
            toast.success("Xóa sản phẩm thành công");
        }
        return response.data;
    }
    catch (error) {
        if (error.response.status === 500) {
            toast.error(error.response.statusText);
        }
        else {
            toast.error(error.response.data);
        }
    }
}