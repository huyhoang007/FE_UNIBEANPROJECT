import { Upload } from "antd";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import storageService from "../../../services/storageService";
import Form from "../../../ui/Form";
import FormRow from "../../../ui/FormRow";
import Input from "../../../ui/Input";
import Textarea from "../../../ui/Textarea";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import {
  SelectForm,
  SelectFormState,
} from "../../../ui/custom/Select/SelectBox/SelectForm";
import { useFilterStation } from "../../orders/useFilterStation";
import { useUpdateStaff } from "./useUpdateStaff";

function StaffFormUpdate({ staffToEdit = {}, onCloseModal }) {
  const { isEditing, editStaff } = useUpdateStaff();
  const { stations } = useFilterStation();
  const [stationOptions, setStationOptions] = useState([]);
  const [stationValid, setStationValid] = useState(null);
  const [image, setImage] = useState(null);
  const { id: editId, ...editValues } = staffToEdit;
  const role = storageService.getRoleLogin();

  const getDataSelectBox = () => {
    if (stations && Array.isArray(stations)) {
      const filteredStations = stations.filter((c) => c.state === "Active");
      if (filteredStations.length > 0) {
        setStationOptions(
          filteredStations.map((c) => ({ value: c.id, label: c.stationName }))
        );
        const check = filteredStations.find(
          (station) => station.id === editValues.stationId
        );
        if (check) {
          setStationValid(check.id);
        }
      }
    }
  };

  useEffect(() => {
    getDataSelectBox();
  }, [stations]);

  const handleChangeImage = (e) => {
    const file = e && e.fileList[0];
    if (file) {
      setImage(e.file);
    } else {
      setImage(null);
    }
  };

  const { register, handleSubmit, reset, getValues, setValue, formState } =
    useForm({
      defaultValues: editValues,
    });
  const { errors } = formState;

  const handleStationOptions = (selectedOption) => {
    setValue("stationId", selectedOption, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  function onSubmit(data) {
    editStaff(
      { staffId: editId, staffData: { ...data, image } },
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
      <FormRow label="Tên nhân viên" error={errors?.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          disabled={isEditing}
          placeholder="Nhập tên nhân viên..."
          {...register("fullName", {
            required: "Vui lòng nhập tên nhân viên",
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 ||
                "Tên nhân viên phải chứa ít nhất 3 kí tự"
            },
            maxLength: {
              value: 50,
              message: "Tên nhân viên tối đa 50 kí tự"
            },
          })}
        ></Input>
      </FormRow>

      {role === "Admin" && stationOptions.length > 0 ? (
        <FormRow label="Trạm phụ trách" error={errors?.stationId?.message}>
          <SelectForm
            id="stationId"
            {...register("stationId")}
            disabled={isEditing}
            onChange={handleStationOptions}
            options={stationOptions}
            value={
              editValues.stationId === stationValid
                ? editValues.stationId
                : "Trạm đang không hoạt động"
            }
            inModal={true}
          />
        </FormRow>
      ) : null}

      <FormRow label="Ảnh nhân viên">
        <Upload
          accept="image/*"
          id="image"
          listType="picture-card"
          beforeUpload={() => false}
          onChange={handleChangeImage}
          showUploadList={false}
          disabled={isEditing}
        >
          {image && image.name ? (
            <img
              src={URL.createObjectURL(new Blob([image]))}
              alt="avatar"
              style={{ width: "100%" }}
            />
          ) : (
            <img src={staffToEdit?.avatar} alt="avatar" />
          )}
        </Upload>
      </FormRow>

      <FormRow label="Mô tả" error={errors?.description?.message}>
        <Textarea
          type="text"
          id="description"
          disabled={isEditing}
          placeholder="Nhập mô tả..."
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

      {role === "Admin" && (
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
      )}

      <FormRow>
        <ButtonCustom
          $variations="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
          disabled={isEditing}
        >
          Hủy bỏ
        </ButtonCustom>
        <ButtonCustom disabled={isEditing}>Lưu thay đổi</ButtonCustom>
      </FormRow>
    </Form>
  );
}

export default StaffFormUpdate;
