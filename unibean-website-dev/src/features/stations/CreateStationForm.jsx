import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import Textarea from "../../ui/Textarea";
import ImageCardEditForm from "./ImageCardEditForm";
import { useCreateStation } from "./useCreateStation";
import { useEditStation } from "./useEditStation";

function CreateStationForm({ stationToEdit = {}, onCloseModal }) {
  const { isCreating, createStation } = useCreateStation();
  const { isEditing, editStation } = useEditStation();

  const isWorking = isCreating || isEditing;
  const {
    id: editId,
    openingHours,
    closingHours,
    ...editValues
  } = stationToEdit;

  const isEditSession = Boolean(editId);

  const [fileImageStation, setFileImageStation] = useState(null);

  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0];
    setFileImageStation(selectedFile);
  };

  const handleFileImageRemove = () => {
    setFileImageStation(null);
    setValue("image", null);
  };

  const { register, handleSubmit, reset, getValues, setValue, formState } =
    useForm({
      defaultValues: isEditSession ? editValues : {},
    });
  const { errors } = formState;

  const formattedOpeningHours = openingHours ? openingHours.slice(0, 5) : "";
  const formattedClosingHours = closingHours ? closingHours.slice(0, 5) : "";

  const validateClosingTime = (value) => {
    const openingTime = getValues("openingHours");
    return (
      value > openingTime || "Thời gian đóng cửa phải sau thời gian mở cửa"
    );
  };

  function onSubmit(data) {
    // console.log(data);
    const image = typeof data.image === "string" ? data.image : data.image[0];

    if (isEditSession)
      editStation(
        { newStationData: { ...data, image }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createStation(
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

  const handlePhoneInput = (event) => {
    event.target.value = event.target.value.replace(/\D/g, "");
  };

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow label="Tên trạm nhận hàng" error={errors?.stationName?.message}>
        <Input
          type="text"
          id="stationName"
          disabled={isWorking}
          {...register("stationName", {
            required: "Hãy nhập tên trạm nhận hàng",
            maxLength: {
              value: 50,
              message: "Tên trạm nhận hàng tối đa 50 kí tự",
            },
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 ||
                "Tên trạm nhận hàng ít nhất 3 kí tự",
            },
          })}
        />
      </FormRow>

      <FormRow label="Địa chỉ" error={errors?.address?.message}>
        <Input
          type="text"
          id="address"
          disabled={isWorking}
          {...register("address", {
            required: "Hãy nhập địa chỉ",
            maxLength: {
              value: 200,
              message: "Địa chỉ tối đa 200 kí tự",
            },
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 || "Địa chỉ ít nhất 3 kí tự",
            },
          })}
        />
      </FormRow>

      <FormRow label="Mở cửa" error={errors?.openingHours?.message}>
        <Input
          type="time"
          id="openingHours"
          disabled={isWorking}
          defaultValue={formattedOpeningHours}
          {...register("openingHours", {
            required: "Hãy nhập giờ mở cửa",
          })}
        />
      </FormRow>

      <FormRow label="Đóng cửa" error={errors?.closingHours?.message}>
        <Input
          type="time"
          id="closingHours"
          disabled={isWorking}
          defaultValue={formattedClosingHours}
          {...register("closingHours", {
            required: "Hãy nhập giờ đóng cửa",
            validate: validateClosingTime,
          })}
        />
      </FormRow>

      <FormRow label="Số điện thoại" error={errors?.phone?.message}>
        <Input
          type="tel"
          id="phone"
          disabled={isWorking}
          {...register("phone", {
            required: "Hãy nhập số điện thoại",
            pattern: {
              value: /^[0-9]{10,11}$/,
              message: "Vui lòng nhập số điện thoại hợp lệ",
            },
          })}
          onInput={handlePhoneInput}
        />
      </FormRow>

      <FormRow label="Email" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          disabled={isWorking}
          {...register("email", {
            required: "Hãy nhập email",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Email không hợp lệ",
            },
          })}
        />
      </FormRow>

      <FormRow label="Mô tả" error={errors?.description?.message}>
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
        <ImageCardEditForm
          label="Ảnh trạm nhận hàng"
          error={errors?.image?.message}
          file={fileImageStation}
          avatar={editValues.image}
          fileRemove={handleFileImageRemove}
        >
          <FileInput
            id="image"
            accept="image/*"
            {...register("image", {
              required:
                !getValues("image") || getValues("image").length === 0
                  ? "Thêm hình ảnh trạm nhận hàng"
                  : false,
            })}
            onChange={handleImageChange}
          />
        </ImageCardEditForm>
      ) : (
        <ImageCardEditForm
          label="Ảnh trạm nhận hàng"
          error={errors?.image?.message}
          file={fileImageStation}
          avatar={editValues.image}
          fileRemove={handleFileImageRemove}
        >
          <FileInput
            id="image"
            accept="image/*"
            {...register("image", {
              required:
                !getValues("image") || getValues("image").length === 0
                  ? "Thêm hình ảnh trạm nhận hàng"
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
          onClick={() => onCloseModal?.()}
        >
          Hủy bỏ
        </Button>
        <Button disabled={isWorking}>
          {isEditSession ? "Chỉnh sửa trạm" : "Tạo trạm mới"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateStationForm;
