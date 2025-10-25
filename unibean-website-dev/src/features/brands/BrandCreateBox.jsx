import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import styled, { css } from "styled-components";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";
import FileInput from "../../ui/FileInput";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";
import FormRow from "./FormRow";
import ImageCard from "./ImageCard";
import { useCreateBrand } from "./useCreateBrand";
import { useEditBrand } from "./useEditBrand";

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

const TimeFrameContainer = styled.div`
  display: flex;
  gap: 3rem;
  padding-top: 12px;
`;

const TimeFrameHalf = styled.div`
  flex: 1;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.2rem;
  justify-content: space-between;
  margin: 5px 1px 30px;
`;

const StyledImageBox = styled.section`
  background-color: var(--box-bg);
  padding: 30px;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--box-shadow);
  margin-bottom: 3rem;
`;

function BrandCreateBox({ brandToEdit = {}, onCloseModal }) {
  const navigate = useNavigate();

  const { isCreating, createBrand } = useCreateBrand();
  const { isEditing, editBrand } = useEditBrand();

  const isWorking = isCreating || isEditing;
  const { id: editId, openingHours, closingHours, ...editValues } = brandToEdit;

  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, getValues, setValue, formState } =
    useForm({
      defaultValues: isEditSession ? editValues : {},
    });
  const { errors } = formState;

  const [file, setFile] = useState(null);
  const [fileLogo, setFileLogo] = useState(null);

  const handleCoverPhotoChange = (event) => {
    const selectedFile = event.target.files[0];

    setFile(selectedFile);
  };

  const handleFileRemove = () => {
    setFile(null);
    setValue("coverPhoto", null);
  };

  const handleLogoChange = (event) => {
    const selectedFile = event.target.files[0];
    setFileLogo(selectedFile);
  };

  const handleFileLogoRemove = () => {
    setFileLogo(null);
    setValue("logo", null);
  };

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
    const logo = typeof data.logo === "string" ? data.logo : data.logo[0];
    const coverPhoto =
      typeof data.coverPhoto === "string"
        ? data.coverPhoto
        : data.coverPhoto[0];

    console.log("data", data);

    if (isEditSession)
      editBrand(
        { newBrandData: { ...data, logo, coverPhoto }, id: editId },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createBrand(
        { ...data, logo: logo, coverPhoto: coverPhoto },
        {
          onSuccess: (data) => {
            reset();
            resetForm();
            onCloseModal?.();
            navigate(`/brands`);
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
    setFileLogo(null);
  };

  return (
    <div>
      <Form
        onSubmit={handleSubmit(onSubmit, onError)}
        type={onCloseModal ? "modal" : "regular"}
      >
        <ButtonGroup>
          <ButtonText onClick={() => navigate(`/brands`)}>
            &larr; Quay lại
          </ButtonText>

          <Button disabled={isWorking}>
            {isEditSession ? "Chỉnh sửa thương hiệu" : "Tạo thương hiệu mới"}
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
                      maxLength: {
                        value: 50,
                        message: "Tên tài khoản tối đa 50 kí tự",
                      },
                      validate: {
                        noWhiteSpace: (value) =>
                          value.trim().length >= 5 ||
                          "Tên tài khoản phải có ít nhất 5 kí tự",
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
              <FormRow
                label="Tên thương hiệu"
                error={errors?.brandName?.message}
              >
                <Input
                  type="text"
                  id="brandName"
                  disabled={isWorking}
                  placeholder="Nhập tên thương hiệu"
                  {...register("brandName", {
                    required: "Hãy nhập tên thương hiệu",
                    maxLength: {
                      value: 50,
                      message: "Tên thương hiệu tối đa 50 kí tự",
                    },
                    validate: {
                      noWhiteSpace: (value) =>
                        value.trim().length >= 3 ||
                        "Tên thương hiệu ít nhất 3 kí tự",
                    },
                  })}
                />
              </FormRow>

              <FormRow label="Tên viết tắt" error={errors?.acronym?.message}>
                <Input
                  type="text"
                  id="acronym"
                  disabled={isWorking}
                  placeholder="Nhập tên viết tắt..."
                  {...register("acronym", {
                    required: "Hãy nhập tên viết tắt",
                  })}
                />
              </FormRow>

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

              <FormRow label="Mô tả" error={errors?.description?.message}>
                <Textarea
                  type="number"
                  id="description"
                  disabled={isWorking}
                  placeholder="Nhập mô tả..."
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
            </StyledStationDataBox>
          </LeftFormHalf>

          <RightFormHalf>
            <StyledImageBox>
              <Header>
                <div>Logo</div>
              </Header>
              <ImageCard
                label=""
                error={errors?.logo?.message}
                file={fileLogo}
                fileRemove={handleFileLogoRemove}
              >
                <FileInput
                  id="logo"
                  accept="image/*"
                  label="Chọn ảnh"
                  {...register("logo", {
                    required: "Thêm logo thương hiệu",
                  })}
                  onChange={handleLogoChange}
                />
              </ImageCard>
            </StyledImageBox>

            <StyledImageBox>
              <Header>
                <div>Ảnh bìa</div>
              </Header>
              <ImageCard
                label=""
                error={errors?.coverPhoto?.message}
                file={file}
                fileRemove={handleFileRemove}
              >
                <FileInput
                  id="coverPhoto"
                  accept="image/*"
                  label="Chọn ảnh"
                  {...register("coverPhoto", {
                    required: "Thêm ảnh bìa thương hiệu",
                  })}
                  onChange={handleCoverPhotoChange}
                />
              </ImageCard>
            </StyledImageBox>

            <StyledStationDataBox>
              <Header>
                <div>Thời gian làm việc</div>
              </Header>
              <TimeFrameContainer>
                <TimeFrameHalf>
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
                </TimeFrameHalf>

                <TimeFrameHalf>
                  <FormRow
                    label="Đóng cửa"
                    error={errors?.closingHours?.message}
                  >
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
                </TimeFrameHalf>
              </TimeFrameContainer>
            </StyledStationDataBox>

            <StyledStationDataBox>
              <Header>
                <div>Địa chỉ</div>
              </Header>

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
            </StyledStationDataBox>

            {isEditSession ? (
              <FormRow
                label="Trạng thái hoạt động"
                error={errors?.state?.message}
              >
                <Select
                  id="state"
                  disabled={isWorking}
                  defaultValue={editValues.state}
                  onChange={(event) => {
                    const selectedOption = event.target.value;
                    setValue("state", selectedOption, {
                      shouldDirty: true,
                      shouldValidate: true,
                    });
                  }}
                  options={[
                    { value: "true", label: "ACTIVE" },
                    { value: "false", label: "INACTIVE" },
                  ]}
                />
              </FormRow>
            ) : null}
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
            {isEditSession ? "Chỉnh sửa thương hiệu" : "Tạo thương hiệu mới"}
          </Button>
        </FormRow>
      </Form>
    </div>
  );
}

export default BrandCreateBox;
