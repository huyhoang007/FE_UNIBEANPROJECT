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
import { useCreateUniversity } from "./useCreateUniversity";
import { useUpdateUniversity } from "./useUpdateUniversity";

function UniversityFormUpdate({ universityToEdit = {}, onCloseModal }) {
  const { isCreating, createUniversity } = useCreateUniversity();
  const { isEditing, editUniversity } = useUpdateUniversity();
  const [image, setImage] = useState(null);

  const isWorking = isCreating || isEditing;

  const { id: editId, link, ...editValues } = universityToEdit;

  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, getValues, setValue, formState } =
    useForm({
      defaultValues: isEditSession ? editValues : {},
    });
  const { errors } = formState;

  const handlePhoneInput = (event) => {
    event.target.value = event.target.value.replace(/\D/g, "");
  };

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
      editUniversity(
        { universityData: { ...data, image }, universityId: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    } else {
      createUniversity(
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
      <FormRow label="Trường đại học" error={errors?.universityName?.message}>
        <Input
          type="text"
          id="universityName"
          placeholder="Nhập tên trường đại học..."
          disabled={isWorking}
          {...register("universityName", {
            required: "Vui lòng nhập tên trường",
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 ||
                "Tên trường đại học phải chứa ít nhất 3 kí tự"
            },
            maxLength: {
              value: 50,
              message: "Tên trường đại học tối đa 50 kí tự"
            }
          })}
        ></Input>
      </FormRow>

      <FormRow label="Số điện thoại" error={errors?.phone?.message}>
        <Input
          type="tel"
          id="phone"
          disabled={isWorking}
          placeholder="Ví dụ: 0909339779"
          {...register("phone", {
            required: "Vui lòng nhập số điện thoại",
            pattern: {
              value: /^[0-9]{10,11}$/,
              message: "Số điện thoại hợp lệ phải từ 10 đến 11 số"
            }
          })}
          onInput={handlePhoneInput}
        />
      </FormRow>

      <FormRow label="Email" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          disabled={isWorking}
          placeholder="Nhập địa chỉ email..."
          {...register("email", {
            required: "Vui lòng nhập email",
            pattern: {
              value: /^(?!\.)[a-zA-Z0-9]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}$/,
              message: "Định dạng email không hợp lệ"
            }
          })}
        />
      </FormRow>

      <FormRow label="Link Website (nếu có)">
        <Input
          type="text"
          id="link"
          defaultValue={link !== "null" && link}
          disabled={isWorking}
          placeholder="Nhập link website..."
          {...register("link")}
        />
      </FormRow>

      {isEditSession ? (
        <FormRow label="Ảnh trường đại học">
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
              <img src={universityToEdit?.image} alt="avatar" />
            )}
          </Upload>
        </FormRow>
      ) : (
        <FormRow label="Ảnh trường đại học" error={errors?.image?.message}>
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
            disabled={isEditing}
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
          {isEditSession ? "Lưu thay đổi" : "Tạo trường"}
        </ButtonCustom>
      </FormRow>
    </Form>
  );
}

export default UniversityFormUpdate;
