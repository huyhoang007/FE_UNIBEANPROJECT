import { Radio } from "antd";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import SpinnerMini from "../../ui/SpinnerMini";
import Textarea from "../../ui/Textarea";
import { FormSelect } from "../../ui/custom/Select/SelectBox/SelectForm";
import ImageCardEditForm from "./ImageCardEditForm";
import { useCampuses } from "./useCampuses";
import { useCreateStudent } from "./useCreateStudent";
import { useEditStudent } from "./useEditStudent";
import { useMajorsFilter } from "./useMajorsFilter";

function CreateStudentForm({ studentToEdit = {}, onCloseModal }) {
  const { isCreating, createStudent } = useCreateStudent();
  const { isEditing, editStudent } = useEditStudent();
  const { majorsFilter } = useMajorsFilter();

  const isWorking = isCreating || isEditing;
  const { id: editId, ...editValues } = studentToEdit;
  const { campuses } = useCampuses(editValues.universityId);

  const isEditSession = Boolean(editId);

  const [file, setFile] = useState(null);

  const handleAvatarChange = (event) => {
    const selectedFile = event.target.files[0];

    setFile(selectedFile);
  };

  const handleFileRemove = () => {
    setFile(null);
    setValue("avatar", null);
  };

  const { register, handleSubmit, reset, getValues, setValue, formState } =
    useForm({
      defaultValues: isEditSession ? editValues : {},
    });
  const { errors } = formState;
  const [majorsOptions, setMajorsOptions] = useState([]);
  const [campusesOptions, setCampusesOptions] = useState([]);

  const getDataCampusSelectBox = () => {
    if (campuses?.result?.length > 0) {
      setCampusesOptions(
        campuses.result.map((campus) => ({
          value: campus.id,
          label: campus.campusName,
        }))
      );
    }
  };

  const getDataSelectBox = () => {
    if (majorsFilter?.result?.length > 0) {
      setMajorsOptions(
        majorsFilter.result.map((major) => ({
          value: major.id,
          label: major.majorName,
        }))
      );
    }
  };

  useEffect(() => {
    getDataSelectBox();
    getDataCampusSelectBox();
  }, [campuses, majorsFilter]);

  const handleCampusOptions = (selectedOption) => {
    setValue("campusId", selectedOption, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const handleMajorOptions = (selectedOption) => {
    setValue("majorId", selectedOption, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  function onSubmit(data) {
    const studentCardFront =
      typeof data.studentCardFront === "string"
        ? data.studentCardFront
        : data.studentCardFront[0];
    const studentCardBack =
      typeof data.studentCardBack === "string"
        ? data.studentCardBack
        : data.studentCardBack[0];

    const avatar = data.avatar
      ? typeof data.avatar === "string"
        ? data.avatar
        : data.avatar[0]
      : null;

    if (isEditSession)
      editStudent(
        {
          newStudentData: {
            ...data,
            studentCardFront,
            studentCardBack,
            avatar,
          },
          id: editId,
        },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createStudent(
        {
          ...data,
          avatar: avatar,
          studentCardFront: studentCardFront,
          studentCardBack: studentCardBack,
        },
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

  const mapGenderToValue = (gender) => {
    return gender === "Female" ? 1 : 2;
  };

  const handlePhoneInput = (event) => {
    event.target.value = event.target.value.replace(/\D/g, "");
  };

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
      <FormRow label="Tên sinh viên" error={errors?.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          disabled={isWorking}
          {...register("fullName", {
            required: "Hãy nhập tên sinh viên",
            maxLength: {
              value: 50,
              message: "Tên sinh viên tối đa 50 kí tự",
            },
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 || "Tên sinh viên ít nhất 3 kí tự",
            },
          })}
        />
      </FormRow>

      {!isEditSession ? (
        <FormRow label="Tên đăng nhập" error={errors?.userName?.message}>
          <Input
            type="text"
            id="userName"
            disabled={isWorking}
            {...register("userName", {
              required: "Hãy nhập tên đăng nhập",
              pattern: {
                value: /^(?=.*[a-z0-9])[a-z0-9]{5,50}$/i,
                message:
                  "Tên đăng nhập phải chứa chữ cái hoặc số viết thường và có độ dài từ 5 đến 50 ký tự",
              },
            })}
          />
        </FormRow>
      ) : null}

      {!isEditSession ? (
        <FormRow label="Mật khẩu" error={errors?.password?.message}>
          <Input
            type="text"
            id="password"
            disabled={isWorking}
            {...register("password", {
              required: "Hãy nhập mật khẩu",
              minLength: {
                value: 8,
                message: "Mật khẩu phải có ít nhất 8 kí tự",
              },
              maxLength: {
                value: 50,
                message: "Mật khẩu tối đa 50 kí tự",
              },
            })}
          />
        </FormRow>
      ) : null}

      <FormRow label="Cơ sở" error={errors?.campusId?.message}>
        {campuses && campuses.result ? (
          <FormSelect
            id="campusId"
            placeholder="Chọn cơ sở"
            disabled={isWorking}
            defaultValue={editValues.campusName}
            onChange={handleCampusOptions}
            options={campusesOptions}
          />
        ) : (
          <SpinnerMini />
        )}
      </FormRow>

      <FormRow label="Chuyên ngành" error={errors?.majorId?.message}>
        {majorsFilter ? (
          <FormSelect
            id="majorId"
            placeholder="Chọn chuyên ngành"
            disabled={isWorking}
            defaultValue={editValues.majorName}
            onChange={handleMajorOptions}
            options={majorsOptions}
          />
        ) : (
          <SpinnerMini />
        )}
      </FormRow>

      {!isEditSession ? (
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
      ) : null}

      {!isEditSession ? (
        <FormRow label="Ngày sinh" error={errors?.dateOfBirth?.message}>
          <Input
            type="text"
            id="dateOfBirth"
            disabled={isWorking}
            {...register("dateOfBirth", {
              required: "Hãy điền ngày sinh",
            })}
          />
        </FormRow>
      ) : null}

      {!isEditSession ? (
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
      ) : null}

      <FormRow label="Địa chỉ" error={errors?.address?.message}>
        <Input
          type="text"
          id="address"
          disabled={isWorking}
          {...register("address", {
            required: "Hãy nhập địa chỉ",
            maxLength: {
              value: 50,
              message: "Địa chỉ tối đa 50 kí tự",
            },
            validate: {
              noWhiteSpace: (value) =>
                value.trim().length >= 3 || "Địa chỉ ít nhất 3 kí tự",
            },
          })}
        />
      </FormRow>

      {!isEditSession ? (
        <FormRow label="Mô tả" error={errors?.description?.message}>
          <Textarea
            type="number"
            id="description"
            disabled={isWorking}
            defaultValue=""
            {...register("description", {
              required: "Hãy nhập mô tả",
              minLength: {
                value: 3,
                message: "Mô tả ít nhất 3 kí tự",
              },
              maxLength: {
                value: 200,
                message: "Mô tả tối đa 200 kí tự",
              },
            })}
          />
        </FormRow>
      ) : null}

      {!isEditSession ? (
        <FormRow label="Mã sinh viên" error={errors?.code?.message}>
          <Input
            type="text"
            id="code"
            disabled={isWorking}
            {...register("code", {
              required: "Hãy nhập mã sinh viên",
            })}
          />
        </FormRow>
      ) : null}

      {isEditSession ? null : (
        <FormRow
          label="Thẻ sinh viên(mặt trước)"
          error={errors?.studentCardFront?.message}
        >
          <FileInput
            id="studentCardFront"
            accept="image/*"
            label="Chọn ảnh"
            {...register("studentCardFront", {
              required: "Thêm ảnh thẻ sinh viên",
            })}
          />
        </FormRow>
      )}

      {isEditSession ? null : (
        <FormRow
          label="Thẻ sinh viên(mặt sau)"
          error={errors?.studentCardBack?.message}
        >
          <FileInput
            id="studentCardBack"
            accept="image/*"
            label="Chọn ảnh"
            {...register("studentCardBack", {
              required: "Thêm ảnh thẻ sinh viên",
            })}
          />
        </FormRow>
      )}

      <FormRow label="Giới tính" error={errors?.gender?.message}>
        <Radio.Group
          id="gender"
          disabled={isWorking}
          onChange={(e) => {
            const selectedValue = e.target.value;
            setValue("gender", selectedValue, {
              shouldDirty: true,
              shouldValidate: true,
            });
          }}
          defaultValue={
            editValues.gender ? mapGenderToValue(editValues.gender) : 1
          }
        >
          <Radio value={1}>Nữ</Radio>
          <Radio value={2}>Nam</Radio>
        </Radio.Group>
      </FormRow>

      {isEditSession ? (
        <ImageCardEditForm
          label="Avatar"
          error={errors?.avatar?.message}
          file={file}
          avatar={editValues.avatar}
          fileRemove={handleFileRemove}
        >
          <FileInput
            id="avatar"
            accept="image/*"
            {...register("avatar")}
            onChange={handleAvatarChange}
          />
        </ImageCardEditForm>
      ) : (
        <FormRow label="Avatar" error={errors?.avatar?.message}>
          <FileInput
            id="avatar"
            accept="image/*"
            label="Chọn ảnh"
            {...register("avatar", {
              required: "Thêm avatar sinh viên",
            })}
          />
        </FormRow>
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
          {isEditSession ? "Chỉnh sửa sinh viên" : "Tạo sinh viên mới"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateStudentForm;
