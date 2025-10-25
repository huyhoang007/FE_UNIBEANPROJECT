import styled, { css } from "styled-components";
import { useState } from "react";
import { DatePicker, Radio } from "antd";
import { Select } from "antd";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import FormRow from "./FormRow";
import { useCreateStudent } from "./useCreateStudent";
import { useEditStudent } from "./useEditStudent";
import { useCampuses } from "./useCampuses";
import SpinnerMini from "../../ui/SpinnerMini";
import ButtonText from "../../ui/ButtonText";
import { useNavigate } from "react-router-dom";
import { useMajorsFilter } from "./useMajorsFilter";
import ImageCard from "./ImageCard";

const { Option } = Select;

const StyledStationDataBox = styled.section`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-lg);
  padding: 2.4rem 4rem;
  box-shadow: var(--box-shadow);
  overflow: hidden;
  margin-bottom: 3rem;
`;

const StyledImageBox = styled.section`
  /* Box */
  background-color: var(--box-bg);
  padding: 30px;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--box-shadow);
  margin-bottom: 3rem;
`;

const Form = styled.form`
  ${(props) =>
    props.type === "regular" &&
    css`
      padding-bottom: 2px;
    `}

  ${(props) =>
    props.type === "modal" &&
    css`
      width: 80rem;
    `}

  overflow: hidden;
  font-size: 1.4rem;
`;

Form.defaultProps = {
  type: "regular",
};

const CustomSelect = styled(Select)`
  .ant-select-selection-placeholder {
    flex: 1;
    overflow: hidden;
    color: #374151;
    white-space: nowrap;
    text-overflow: ellipsis;
    pointer-events: none;
    font-weight: 400;
  }
`;

const CustomDatePicker = styled(DatePicker)`
  border-radius: 5px;
  height: 40px;

  .ant-picker-input > input {
    color: #374151;
    font-weight: 400;
  }

  .ant-picker-input > input::placeholder {
    color: #374151;
    font-weight: 400;
  }
`;

const Header = styled.header`
  color: var(--color-green-600);
  font-size: 1.7rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;

  svg {
    height: 3.2rem;
    width: 3.2rem;
  }

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    font-weight: 600;
    font-size: 1.7rem;
  }

  & span {
    font-family: "Sono";
    font-size: 2rem;
    margin-left: 4px;
  }
`;

const HeaderGender = styled.header`
  color: var(--color-green-600);
  font-size: 1.7rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: -4px;

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    font-weight: 600;
    font-size: 1.7rem;
  }
`;

const BrandFormContainer = styled.div`
  display: flex;
  gap: 3rem;
`;

const LeftFormHalf = styled.div`
  flex: 3;
`;

const RightFormHalf = styled.div`
  flex: 2;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.2rem;
  justify-content: space-between;
  margin: 5px 1px 30px;
`;

function StudentCreateBox({ studentToEdit = {}, onCloseModal }) {
  const navigate = useNavigate();

  const { isCreating, createStudent } = useCreateStudent();
  const { isEditing, editStudent } = useEditStudent();
  const { majorsFilter } = useMajorsFilter();
  const { campuses } = useCampuses();

  const isWorking = isCreating || isEditing;
  const { id: editId, ...editValues } = studentToEdit;

  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, getValues, setValue, formState } =
    useForm({
      defaultValues: isEditSession ? editValues : {},
    });
  const { errors } = formState;

  const [file, setFile] = useState(null);
  const [fileCard, setFileCard] = useState(null);
  const [fileFront, setFileFront] = useState(null);

  const handleAvatarChange = (event) => {
    const selectedFile = event.target.files[0];

    setFile(selectedFile);
  };

  const handleFileRemove = () => {
    setFile(null);
    setValue("avatar", null);
  };

  const handleStudentCardFrontChange = (event) => {
    const selectedFile = event.target.files[0];
    setFileFront(selectedFile);
  };

  const handleFileStudentCardFrontRemove = () => {
    setFileFront(null);
    setValue("studentCardFront", null);
  };

  const handleStudentCardBackChange = (event) => {
    const selectedFile = event.target.files[0];
    setFileCard(selectedFile);
  };

  const handleFileStudentCardBackRemove = () => {
    setFileCard(null);
    setValue("studentCardBack", null);
  };

  const [campusError, setCampusError] = useState("");
  const [majorError, setMajorError] = useState("");
  const [genderError, setGenderError] = useState("");

  function onSubmit(data) {
    const studentCardFront =
      typeof data.studentCardFront === "string"
        ? data.studentCardFront
        : data.studentCardFront[0];
    const studentCardBack =
      typeof data.studentCardBack === "string"
        ? data.studentCardBack
        : data.studentCardBack[0];
    const avatar =
      typeof data.avatar === "string" ? data.avatar : data.avatar[0];

    if (!data.campusId) {
      setCampusError("Vui lòng chọn cơ sở");
      return;
    } else {
      setCampusError("");
    }

    if (!data.majorId) {
      setMajorError("Vui lòng chọn chuyên ngành");
      return;
    } else {
      setMajorError("");
    }

    if (!data.gender) {
      setGenderError("Vui lòng chọn giới tính");
      return;
    } else {
      setGenderError("");
    }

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
            resetForm();
            onCloseModal?.();
            navigate(`/students`);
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

  const resetForm = () => {
    reset();
    setFile(null);
    setFileCard(null);
    setFileFront(null);
  };
  return (
    <div>
      <Form
        onSubmit={handleSubmit(onSubmit, onError)}
        type={onCloseModal ? "modal" : "regular"}
      >
        <ButtonGroup>
          <ButtonText onClick={() => navigate(`/students`)}>
            &larr; Quay lại
          </ButtonText>
          <Button disabled={isWorking}>
            {isEditSession ? "Chỉnh sửa sinh viên" : "Tạo sinh viên mới"}
          </Button>
        </ButtonGroup>
        <BrandFormContainer>
          <LeftFormHalf>
            <StyledStationDataBox>
              <Header>
                <div>Thông tin đăng nhập</div>
              </Header>

              {!isEditSession ? (
                <FormRow
                  label="Tên tài khoản"
                  error={errors?.userName?.message}
                >
                  <Input
                    type="text"
                    id="userName"
                    disabled={isWorking}
                    placeholder="Nhập tên tài khoản..."
                    {...register("userName", {
                      required: "Hãy nhập tên tài khoản",
                      pattern: {
                        value: /^(?=.*[a-z0-9])[a-z0-9]{5,50}$/i,
                        message:
                          "Tên tài khoản phải chứa chữ cái hoặc số viết thường và có độ dài từ 5 đến 50 ký tự",
                      },
                    })}
                  />
                </FormRow>
              ) : null}

              {!isEditSession ? (
                <FormRow label="Mật khẩu" error={errors?.password?.message}>
                  <Input
                    type="password"
                    id="password"
                    disabled={isWorking}
                    placeholder="Nhập mật khẩu"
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
            </StyledStationDataBox>

            <StyledStationDataBox>
              <Header>
                <div>Thông tin cơ bản</div>
              </Header>
              <FormRow label="Tên sinh viên" error={errors?.fullName?.message}>
                <Input
                  type="text"
                  id="fullName"
                  disabled={isWorking}
                  placeholder="Nhập tên sinh viên"
                  {...register("fullName", {
                    required: "Hãy nhập tên sinh viên",
                    maxLength: {
                      value: 50,
                      message: "Tên sinh viên tối đa 50 kí tự",
                    },
                    validate: {
                      noWhiteSpace: (value) =>
                        value.trim().length >= 3 ||
                        "Tên sinh viên ít nhất 3 kí tự",
                    },
                  })}
                />
              </FormRow>

              {!isEditSession ? (
                <FormRow label="Mã sinh viên" error={errors?.code?.message}>
                  <Input
                    type="text"
                    id="code"
                    disabled={isWorking}
                    {...register("code", {
                      required: "Hãy nhập mã sinh viên",
                      validate: {
                        noWhiteSpace: (value) =>
                          value.trim().length >= 1 || "Hãy nhập mã sinh viên",
                      },
                    })}
                    placeholder="Mã số sinh viên"
                  />
                </FormRow>
              ) : null}

              {!isEditSession ? (
                <FormRow label="Email" error={errors?.email?.message}>
                  <Input
                    type="email"
                    id="email"
                    disabled={isWorking}
                    placeholder="Nhập địa chỉ email..."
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
                  <CustomDatePicker
                    style={{ width: "100%" }}
                    disabled={isWorking}
                    placeholder="Ví dụ: 2002-5-20"
                    {...register("dateOfBirth", {
                      required: "Hãy chọn ngày sinh",
                    })}
                    onChange={(date, dateString) => {
                      setValue("dateOfBirth", dateString, {
                        shouldDirty: true,
                        shouldValidate: true,
                      });
                    }}
                  />
                </FormRow>
              ) : null}

              {!isEditSession ? (
                <FormRow label="Số điện thoại" error={errors?.phone?.message}>
                  <Input
                    type="tel"
                    id="phone"
                    disabled={isWorking}
                    placeholder="Ví dụ: 0909339779"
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
                  placeholder="Số nhà, đường, thôn/xóm/ấp, tổ/khu phố"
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
                    placeholder="Nhập mô tả..."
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
              ) : null}
            </StyledStationDataBox>

            <StyledImageBox>
              <Header>
                <div>Ảnh đại diện</div>
              </Header>
              <ImageCard
                label=""
                error={errors?.avatar?.message}
                file={file}
                fileRemove={handleFileRemove}
              >
                <FileInput
                  id="avatar"
                  accept="image/*"
                  label="Chọn ảnh"
                  {...register("avatar", {
                    required: "Thêm ảnh đại diện sinh viên",
                  })}
                  onChange={handleAvatarChange}
                />
              </ImageCard>
            </StyledImageBox>
          </LeftFormHalf>

          <RightFormHalf>
            <StyledStationDataBox>
              <Header>
                <div>Cơ sở</div>
              </Header>
              <FormRow label="Cơ sở học" error={campusError}>
                {campuses && campuses.result ? (
                  <CustomSelect
                    id="campusId"
                    disabled={isWorking}
                    value={getValues("campusId")}
                    onChange={(value) => {
                      setValue("campusId", value, {
                        shouldDirty: true,
                        shouldValidate: true,
                      });
                      setCampusError("");
                    }}
                    placeholder="Chọn cơ sở"
                  >
                    {campuses.result.map((campus) => (
                      <Option key={campus.id} value={campus.id}>
                        {campus.campusName}
                      </Option>
                    ))}
                  </CustomSelect>
                ) : (
                  <SpinnerMini />
                )}
              </FormRow>
            </StyledStationDataBox>
            <StyledStationDataBox>
              <Header>
                <div>Chuyên ngành học</div>
              </Header>
              <FormRow label="Chuyên ngành" error={majorError}>
                {majorsFilter ? (
                  <CustomSelect
                    id="majorId"
                    disabled={isWorking}
                    value={getValues("majorId")}
                    onChange={(value) => {
                      setValue("majorId", value, {
                        shouldDirty: true,
                        shouldValidate: true,
                      });
                      setMajorError("");
                    }}
                    placeholder="Chọn chuyên ngành"
                  >
                    {majorsFilter.result.map((major) => (
                      <Option key={major.id} value={major.id}>
                        {major.majorName}
                      </Option>
                    ))}
                  </CustomSelect>
                ) : (
                  <SpinnerMini />
                )}
              </FormRow>
            </StyledStationDataBox>

            <StyledStationDataBox>
              <HeaderGender>
                <div>Giới tính</div>
              </HeaderGender>
              <FormRow label="" error={genderError}>
                <Radio.Group
                  id="gender"
                  disabled={isWorking}
                  onChange={(e) => {
                    const selectedValue = e.target.value;
                    setValue("gender", selectedValue, {
                      shouldDirty: true,
                      shouldValidate: true,
                    });
                    setGenderError("");
                  }}
                >
                  <Radio value={1}>Nữ</Radio>
                  <Radio value={2}>Nam</Radio>
                </Radio.Group>
              </FormRow>
            </StyledStationDataBox>

            <StyledImageBox>
              <Header>
                <div>Thẻ sinh viên</div>
              </Header>
              <ImageCard
                label="Thẻ sinh viên(mặt trước)"
                error={errors?.studentCardFront?.message}
                file={fileFront}
                fileRemove={handleFileStudentCardFrontRemove}
              >
                <FileInput
                  id="studentCardFront"
                  accept="image/*"
                  label="Chọn ảnh"
                  {...register("studentCardFront", {
                    required: "Thêm ảnh thẻ sinh viên",
                  })}
                  onChange={handleStudentCardFrontChange}
                />
              </ImageCard>
            </StyledImageBox>

            <StyledImageBox>
              <Header>
                <div>Thẻ sinh viên</div>
              </Header>
              <ImageCard
                label="Thẻ sinh viên (mặt sau)"
                error={errors?.studentCardBack?.message}
                file={fileCard}
                fileRemove={handleFileStudentCardBackRemove}
              >
                <FileInput
                  id="studentCardBack"
                  accept="image/*"
                  label="Chọn ảnh"
                  {...register("studentCardBack", {
                    required: "Thêm ảnh thẻ sinh viên",
                  })}
                  onChange={handleStudentCardBackChange}
                />
              </ImageCard>
            </StyledImageBox>
          </RightFormHalf>
        </BrandFormContainer>

        <FormRow>
          <Button
            $variations="secondary"
            type="reset"
            disabled={isWorking}
            onClick={() => {
              onCloseModal?.();
              resetForm();
            }}
          >
            Hủy bỏ
          </Button>
          <Button disabled={isWorking}>
            {isEditSession ? "Chỉnh sửa sinh viên" : "Tạo sinh viên mới"}
          </Button>
        </FormRow>
      </Form>
    </div>
  );
}

export default StudentCreateBox;
