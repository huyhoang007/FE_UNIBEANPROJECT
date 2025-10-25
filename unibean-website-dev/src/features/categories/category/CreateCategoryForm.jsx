import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "../../../ui/Button";
import FileInput from "../../../ui/FileInput";
import Form from "../../../ui/Form";
import FormRow from "../../../ui/FormRow";
import Input from "../../../ui/Input";
import Select from "../../../ui/Select";
import Textarea from "../../../ui/Textarea";
import ImageCardEditForm from "./ImageCardEditForm";
import { useCreateCategory } from "./useCreateCategory";
import { useEditCategory } from "./useEditCategory";

function CreateCategoryForm({ categoryToEdit = {}, onCloseModal }) {
  const { isCreating, createCategory } = useCreateCategory();
  const { isEditing, editCategory } = useEditCategory();

  const isWorking = isCreating || isEditing;
  const { id: editId, ...editValues } = categoryToEdit;
  const isEditSession = Boolean(editId);

  const [fileImageCategory, setFileImageCategory] = useState(null);

  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0];
    setFileImageCategory(selectedFile);
  };

  const handleFileImageRemove = () => {
    setFileImageCategory(null);
    setValue("image", null);
  };

  const { register, handleSubmit, reset, getValues, setValue, formState } =
    useForm({
      defaultValues: isEditSession ? editValues : {},
    });
  const { errors } = formState;

  function onSubmit(data) {
    const image = typeof data.image === "string" ? data.image : data.image[0];

    if (isEditSession)
      editCategory(
        { newCategoryData: { ...data, image }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createCategory(
        { ...data, image: image },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
  }
  function onError(errors) {
    // console.log(errors);
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow label="Tên danh mục" error={errors?.categoryName?.message}>
        <Input
          type="text"
          id="categoryName"
          disabled={isWorking}
          {...register("categoryName", {
            required: "Hãy nhập tên danh mục",
            maxLength: {
              value: 50,
              message: "Tên danh mục tối đa 50 kí tự",
            },
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 || "Tên danh mục ít nhất 3 kí tự",
            },
          })}
        />
      </FormRow>

      <FormRow label="Mô tả cho danh mục" error={errors?.description?.message}>
        <Textarea
          type="number"
          id="description"
          disabled={isWorking}
          defaultValue=""
          {...register("description", {
            required: "Hãy nhập mô tả",
            maxLength: {
              value: 200,
              message: "Mô tả tối đa 200 kí tự",
            },
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 || "Mô tả ít nhất 3 kí tự",
            },
          })}
        />
      </FormRow>

      {isEditSession ? (
        <FormRow label="Trạng thái hoạt động" error={errors?.state?.message}>
          <Select
            id="state"
            disabled={isWorking}
            // defaultValue={editValues.state}
            value={getValues("state")}
            onChange={(event) => {
              const selectedOption = event.target.value;
              setValue("state", selectedOption, {
                shouldDirty: true,
                shouldValidate: true,
              });
            }}
            options={[
              { value: "true", label: "Hoạt động" },
              { value: "false", label: "Không hoạt động" },
            ]}
          />
        </FormRow>
      ) : null}

      {isEditSession ? (
        <ImageCardEditForm
          label="Ảnh danh mục"
          error={errors?.image?.message}
          file={fileImageCategory}
          avatar={editValues.image}
          fileRemove={handleFileImageRemove}
        >
          <FileInput
            id="image"
            accept="image/*"
            {...register("image", {
              required:
                !getValues("image") || getValues("image").length === 0
                  ? "Thêm hình ảnh danh mục"
                  : false,
            })}
            onChange={handleImageChange}
          />
        </ImageCardEditForm>
      ) : (
        <ImageCardEditForm
          label="Ảnh danh mục"
          error={errors?.image?.message}
          file={fileImageCategory}
          avatar={editValues.image}
          fileRemove={handleFileImageRemove}
        >
          <FileInput
            id="image"
            accept="image/*"
            {...register("image", {
              required:
                !getValues("image") || getValues("image").length === 0
                  ? "Thêm hình ảnh danh mục"
                  : false,
            })}
            onChange={handleImageChange}
          />
        </ImageCardEditForm>
      )}

      <FormRow>
        <Button
          $variations="secondary"
          type="reset"
          disabled={isWorking}
          onClick={() => onCloseModal?.()}
        >
          Hủy bỏ
        </Button>
        <Button disabled={isWorking}>
          {isEditSession ? "Chỉnh sửa danh mục" : "Tạo danh mục mới"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCategoryForm;
