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
import { useCreateCampaignType } from "./useCreateCampaignType";
import { useEditCampaignType } from "./useEditCampaignType";

function CreateCampaignTypeForm({ campaignTypeToEdit = {}, onCloseModal }) {
  const { isCreating, createCampaignType } = useCreateCampaignType();
  const { isEditing, editCampaignType } = useEditCampaignType();

  const isWorking = isCreating || isEditing;
  const { id: editId, ...editValues } = campaignTypeToEdit;
  const isEditSession = Boolean(editId);

  const [fileImageCampaignType, setFileImageCampaignType] = useState(null);

  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0];
    setFileImageCampaignType(selectedFile);
  };

  const handleFileImageRemove = () => {
    setFileImageCampaignType(null);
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
      editCampaignType(
        { newCampaignTypeData: { ...data, image }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createCampaignType(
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
      <FormRow label="Tên loại chiến dịch" error={errors?.typeName?.message}>
        <Input
          type="text"
          id="typeName"
          disabled={isWorking}
          {...register("typeName", {
            required: "Hãy nhập tên loại chiến dịch",
            maxLength: {
              value: 50,
              message: "Tên loại chiến dịch tối đa 50 kí tự",
            },
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 ||
                "Tên loại chiến dịch ít nhất 3 kí tự",
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Mô tả cho loại chiến dịch"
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
              value: 1000,
              message: "Mô tả tối đa 1000 kí tự",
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
          label="Ảnh loại chiến dịch"
          error={errors?.image?.message}
          file={fileImageCampaignType}
          avatar={editValues.image}
          fileRemove={handleFileImageRemove}
        >
          <FileInput
            id="image"
            accept="image/*"
            {...register("image", {
              required:
                !getValues("image") || getValues("image").length === 0
                  ? "Thêm hình ảnh loại chiến dịch"
                  : false,
            })}
            onChange={handleImageChange}
          />
        </ImageCardEditForm>
      ) : (
        <ImageCardEditForm
          label="Ảnh loại chiến dịch"
          error={errors?.image?.message}
          file={fileImageCampaignType}
          avatar={editValues.image}
          fileRemove={handleFileImageRemove}
        >
          <FileInput
            id="image"
            accept="image/*"
            {...register("image", {
              required:
                !getValues("image") || getValues("image").length === 0
                  ? "Thêm hình ảnh loại chiến dịch"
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
            ? "Chỉnh sửa loại chiến dịch"
            : "Tạo loại chiến dịch mới"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCampaignTypeForm;
