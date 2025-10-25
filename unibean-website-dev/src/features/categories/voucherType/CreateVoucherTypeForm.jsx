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
import { useCreateVoucherType } from "./useCreateVoucherType";
import { useEditVoucherType } from "./useEditVoucherType";

function CreateVoucherTypeForm({ voucherTypeToEdit = {}, onCloseModal }) {
  const { isCreating, createVoucherType } = useCreateVoucherType();
  const { isEditing, editVoucherType } = useEditVoucherType();

  const isWorking = isCreating || isEditing;
  const { id: editId, ...editValues } = voucherTypeToEdit;
  const isEditSession = Boolean(editId);

  const [fileImageVoucherType, setFileImageVoucherType] = useState(null);

  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0];
    setFileImageVoucherType(selectedFile);
  };

  const handleFileImageRemove = () => {
    setFileImageVoucherType(null);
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
      editVoucherType(
        { newVoucherTypeData: { ...data, image }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createVoucherType(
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
      <FormRow label="Tên loại khuyến mãi" error={errors?.typeName?.message}>
        <Input
          type="text"
          id="typeName"
          disabled={isWorking}
          {...register("typeName", {
            required: "Hãy nhập tên loại khuyến mãi",
            maxLength: {
              value: 50,
              message: "Tên loại khuyến mãi tối đa 50 kí tự",
            },
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 ||
                "Tên loại khuyến mãi ít nhất 3 kí tự",
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Mô tả cho khuyến mãi"
        error={errors?.description?.message}
      >
        <Textarea
          type="number"
          id="description"
          disabled={isWorking}
          defaultValue=""
          {...register("description", {
            required: "Hãy nhập mô tả",
            maxLength: {
              value: 500,
              message: "Mô tả tối đa 500 kí tự",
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
          label="Ảnh loại khuyến mãi"
          error={errors?.image?.message}
          file={fileImageVoucherType}
          avatar={editValues.image}
          fileRemove={handleFileImageRemove}
        >
          <FileInput
            id="image"
            accept="image/*"
            {...register("image", {
              required:
                !getValues("image") || getValues("image").length === 0
                  ? "Thêm hình ảnh loại khuyến mãi"
                  : false,
            })}
            onChange={handleImageChange}
          />
        </ImageCardEditForm>
      ) : (
        <ImageCardEditForm
          label="Ảnh loại khuyến mãi"
          error={errors?.image?.message}
          file={fileImageVoucherType}
          avatar={editValues.image}
          fileRemove={handleFileImageRemove}
        >
          <FileInput
            id="image"
            accept="image/*"
            {...register("image", {
              required:
                !getValues("image") || getValues("image").length === 0
                  ? "Thêm hình ảnh loại khuyến mãi"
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
          {isEditSession
            ? "Chỉnh sửa loại khuyến mãi"
            : "Tạo loại khuyến mãi mới"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateVoucherTypeForm;
