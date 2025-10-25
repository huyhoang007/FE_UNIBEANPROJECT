import { PlusOutlined } from "@ant-design/icons";
import { Upload } from "antd";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Form from "../../../ui/Form";
import FormRow from "../../../ui/FormRow";
import Input from "../../../ui/Input";
import Textarea from "../../../ui/Textarea";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import { SelectFormState } from "../../../ui/custom/Select/SelectBox/SelectForm";
import { useCreateMajor } from "./useCreateMajor";
import { useUpdateMajor } from "./useUpdateMajor";

function MajorForm({ majorToEdit = {}, onCloseModal }) {
  const { isCreating, createMajor } = useCreateMajor();
  const { isEditing, editMajor } = useUpdateMajor();
  const [image, setImage] = useState(null);

  const isWorking = isCreating || isEditing;

  const { id: editId, ...editValues } = majorToEdit;

  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, getValues, setValue, formState } =
    useForm({
      defaultValues: isEditSession ? editValues : {},
    });
  const { errors } = formState;

  const handleChangeImage = (e) => {
    const file = e && e.fileList[0];
    if (file) {
      setImage(e.file);
    } else {
      setImage(null);
    }
  };

  function onSubmit(data) {
    if (isEditSession) {
      editMajor(
        { majorData: { ...data, image }, majorId: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    } else {
      createMajor(
        { ...data, image: image },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    }
  }
  function onError(errors) {
    // console.log(errors);
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow label="Tên chuyên ngành" error={errors?.majorName?.message}>
        <Input
          type="text"
          id="majorName"
          placeholder="Nhập tên chuyên ngành..."
          disabled={isWorking}
          {...register("majorName", {
            required: "Vui lòng nhập tên chuyên ngành",
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 ||
                "Tên chuyên ngành phải chứa ít nhất 3 kí tự"
            },
            maxLength: {
              value: 50,
              message: "Tên chuyên ngành tối đa 50 kí tự"
            }
          })}
        ></Input>
      </FormRow>

      {isEditSession ? (
        <FormRow label="Ảnh chuyên ngành">
          <Upload
            accept="image/*"
            id="image"
            listType="picture-card"
            beforeUpload={() => false}
            onChange={handleChangeImage}
            showUploadList={false}
            disabled={isWorking}
          >
            {image && image.name ? (
              <img
                src={URL.createObjectURL(new Blob([image]))}
                alt="avatar"
                style={{ width: "100%" }}
              />
            ) : (
              <img src={majorToEdit?.image} alt="avatar" />
            )}
          </Upload>
        </FormRow>
      ) : (
        <FormRow label="Ảnh chuyên ngành">
          <Upload
            accept="image/*"
            id="image"
            listType="picture-card"
            beforeUpload={() => false}
            onChange={handleChangeImage}
            showUploadList={false}
            disabled={isWorking}
          >
            {image && image.name ? (
              <img
                src={URL.createObjectURL(new Blob([image]))}
                alt="avatar"
                style={{ width: "100%" }}
              />
            ) : (
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>Tải ảnh lên</div>
              </div>
            )}
          </Upload>
        </FormRow>
      )}

      <FormRow label="Mô tả" error={errors?.description?.message}>
        <Textarea
          type="text"
          id="description"
          placeholder="Nhập mô tả..."
          disabled={isWorking}
          {...register("description", {
            required: "Vui lòng nhập mô tả",
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 ||
                "Mô tả ít nhất 3 kí tự"
            },
            maxLength: {
              value: 500,
              message: "Mô tả tối đa 500 kí tự"
            }
          })}
        ></Textarea>
      </FormRow>

      {isEditSession ? (
        <FormRow label="Trạng thái hoạt động" error={errors?.state?.message}>
          <SelectFormState
            id="state"
            disabled={isWorking}
            value={editValues?.state === true ? "Hoạt động" : "Không hoạt động"}
            {...register("state")}
            options={[
              editValues?.state === true
                ? { value: "false", label: "Không hoạt động" }
                : { value: "true", label: "Hoạt động" },
            ]}
            onChange={(selectedOption) => {
              setValue("state", selectedOption, {
                shouldDirty: true,
                shouldValidate: true,
              });
            }}
          />
        </FormRow>
      ) : null}

      <FormRow>
        <ButtonCustom
          $variations="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
          disabled={isWorking}
        >
          Hủy bỏ
        </ButtonCustom>
        <ButtonCustom disabled={isWorking}>
          {isEditSession ? "Lưu thay đổi" : "Tạo chuyên ngành"}
        </ButtonCustom>
      </FormRow>
    </Form>
  );
}

export default MajorForm;
