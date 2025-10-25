import toast from "react-hot-toast";
import { categoriesServices } from "../../services/categories.service";

export async function getCategories({ page, limit, sortBy, search }) {
  try {
    const response = await categoriesServices.getCategories({
      page,
      limit: Number(limit),
      sort: sortBy,
      search,
    });
    return response.data;
  } catch (error) {
    toast.error(error.response.data);
  }
}

export async function getCategoryById(categoryId) {
  try {
    const response = await categoriesServices.getCategoryById(categoryId);
    return response.data;
  } catch (error) {
    throw new Error("Không thể tải danh mục");
  }
}

export async function createEditCategory(newCategory, id) {
  const stateValue = newCategory.state !== undefined ? newCategory.state : true;

  const formData = new FormData();
  formData.append("CategoryName", newCategory.categoryName);
  formData.append("Image", newCategory.image);
  formData.append("Description", newCategory.description);
  formData.append("State", stateValue);

  if (!id) {
    try {
      const response = await categoriesServices.createCategory({
        params: formData,
      });
      return response.data;
    } catch (error) {
      throw new Error("Không thể tạo danh mục");
    }
  }

  //B) EDIT
  if (id) {
    try {
      const response = await categoriesServices.updateCategoryById({
        categoryId: id,
        params: formData,
      });
      return response.data;
    } catch (error) {
      throw new Error("Không thể cập nhật danh mục");
    }
  }
}

export async function deleteCategoryById(categoryId) {
  try {
    const response = await categoriesServices.deleteCategoryById({
      categoryId,
    });
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 400) {
      const apiErrorMessage = error.response.data;
      throw new Error(apiErrorMessage);
    } else {
      throw new Error("Không thể xóa danh mục");
    }
  }
}

export async function getCategoryFilter() {
  try {
    const response = await categoriesServices.getCategoryFilter({
      sort: "Id,desc",
      page: 1,
      limit: 100,
    });
    return response.data.result;
  } catch (error) {
    throw new Error("Categories could not be loaded");
  }
}
