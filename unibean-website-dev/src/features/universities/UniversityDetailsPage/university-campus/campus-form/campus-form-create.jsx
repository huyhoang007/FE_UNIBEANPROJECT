import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import styled, { css } from "styled-components";
import { useMoveBack } from "../../../../../hooks/useMoveBack";
import ButtonText from "../../../../../ui/ButtonText";
import FileInput from "../../../../../ui/FileInput";
import Input from "../../../../../ui/Input";
import Textarea from "../../../../../ui/Textarea";
import { CreateUpdateButton } from "../../../../../ui/custom/Button/Button";
import { CustomFormRow } from "../../../../../ui/custom/Form/InputItem/CustomFormItem";
import { FormSelect } from "../../../../../ui/custom/Select/SelectBox/SelectForm";
import { ReviewImageUpload } from "../../../../../ui/custom/Upload/UploadImage";
import { useAreaFilter } from "./useAreaFilter";
import { useCreateCampus } from "./useCreateCampus";

const StyledDataBox = styled.section`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-lg);
  padding: 2.4rem 4rem;
  overflow: hidden;
  margin-bottom: 3rem;
`;

const Form = styled.form`
  ${(props) =>
    props.type === "regular" &&
    css`
      padding-bottom: 2px;

      /* Box */
      /* background-color: var(--color-grey-0); */
      /* border: 1px solid var(--color-grey-100); */
      /* border-radius: var(--border-radius-md); */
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

const CampusFormContainer = styled.div`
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

function CampusFormCreate() {
  const moveBack = useMoveBack();
  const { isCreating, createCampus } = useCreateCampus();
  const { universityId } = useParams();
  const { areas } = useAreaFilter();
  const [areaOptions, setAreaOptions] = useState([]);
  const [areaError, setAreaError] = useState("");
  const [fileCard, setFileCard] = useState(null);

  const getDataSelectBox = () => {
    if (areas && Array.isArray(areas)) {
      const filteredAreas = areas.filter(c => c.state);
      if (filteredAreas.length > 0) {
        setAreaOptions(filteredAreas.map(c => ({ value: c.id, label: c.areaName })));
      }
    }
  };

  useEffect(() => {
    getDataSelectBox();
  }, [areas]);

  const { register, handleSubmit, reset, getValues, setValue, formState } =
    useForm({
      defaultValues: {}
    });
  const { errors } = formState;

  const handleAreaOptions = (value) => {
    setValue("areaId", value, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setAreaError("");
  }

  const validateClosingTime = (value) => {
    const openingTime = getValues("openingHours");
    return (
      value > openingTime || "Thời gian đóng cửa phải sau thời gian mở cửa"
    );
  };

  const handlePhoneInput = (event) => {
    event.target.value = event.target.value.replace(/\D/g, "");
  };

  const handleAvatarRemove = () => {
    setFileCard(null);
    setValue("image", null);
  };

  const handleAvatarChange = (event) => {
    const selectedFile = event.target.files[0];
    setFileCard(selectedFile);
  };

  function onSubmit(data) {
    const image = typeof data.image === "string" ? data.image : data.image[0];
    if (!data.areaId) {
      setAreaError("Vui lòng chọn khu vực");
      return;
    }
    else {
      setAreaError("");
    }
    createCampus(
      { ...data, universityId: universityId, image: image }
    );
  }

  function onError(errors) {
    console.log(errors);
  }

  return (
    <div>

      <ButtonGroup>
        <ButtonText onClick={moveBack}>
          &larr; Quay lại
        </ButtonText>
      </ButtonGroup>

      <Form
        onSubmit={handleSubmit(onSubmit, onError)}
        type="regular"
      >
        <CampusFormContainer>
          <LeftFormHalf>
            <StyledDataBox>
              <Header>
                <div>
                  Thông tin cơ bản
                </div>
              </Header>

              <CustomFormRow
                label="Tên cơ sở"
                error={errors?.campusName?.message}>
                <Input
                  type="text"
                  id="campusName"
                  disabled={isCreating}
                  placeholder="Nhập tên cơ sở"
                  {...register("campusName", {
                    required: "Vui lòng nhập tên cơ sở",
                    validate: {
                      noWhiteSpace: (value) =>
                        value.trim().length >= 3 ||
                        "Tên cơ sở ít nhất 3 kí tự"
                    },
                    maxLength: {
                      value: 50,
                      message: "Tên cơ sở tối đa 50 kí tự"
                    }
                  })}
                />
              </CustomFormRow>

              <CustomFormRow label="Số điện thoại" error={errors?.phone?.message}>
                <Input
                  type="tel"
                  id="phone"
                  disabled={isCreating}
                  placeholder="Ví dụ: 0909339779"
                  {...register("phone", {
                    required: "Vui lòng nhập số điện thoại",
                    pattern: {
                      value: /^[0-9]{10,11}$/,
                      message: "Số điện thoại hợp lệ phải từ 10 đến 11 số",
                    },
                  })}
                  onInput={handlePhoneInput}
                />
              </CustomFormRow>

              <CustomFormRow label="Email" error={errors?.email?.message}>
                <Input
                  type="email"
                  id="email"
                  disabled={isCreating}
                  placeholder="Nhập địa chỉ email..."
                  {...register("email", {
                    required: "Vui lòng nhập email",
                    pattern: {
                      value: /^(?!\.)[a-zA-Z0-9]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}$/,
                      message: "Định dạng email không hợp lệ"
                    }
                  })}
                />
              </CustomFormRow>

              <CustomFormRow
                label="Link Website (nếu có)"
                error={errors?.link?.message}>
                <Input
                  type="text"
                  id="link"
                  disabled={isCreating}
                  placeholder="Nhập link website..."
                  {...register("link")}
                />
              </CustomFormRow>

              <CustomFormRow label="Mô tả" error={errors?.description?.message}>
                <Textarea
                  type="text"
                  id="description"
                  disabled={isCreating}
                  placeholder="Nhập mô tả..."
                  defaultValue=""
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
                />
              </CustomFormRow>
            </StyledDataBox>

            <StyledDataBox>
              <Header>
                <div>Địa chỉ</div>
              </Header>

              <CustomFormRow label="Địa chỉ" error={errors?.address?.message}>
                <Input
                  type="text"
                  id="address"
                  disabled={isCreating}
                  placeholder="Số nhà, đường, thôn/xóm/ấp, tổ/khu phố"
                  {...register("address", {
                    required: "Vui lòng nhập địa chỉ",
                    validate: {
                      noWhiteSpace: (value) =>
                        value.trim().length >= 3 ||
                        "Địa chỉ không hợp lệ"
                    },
                    maxLength: {
                      value: 200,
                      message: "Địa chỉ tối đa 200 kí tự"
                    }
                  })}
                />
              </CustomFormRow>
            </StyledDataBox>
          </LeftFormHalf>

          <RightFormHalf>
            <StyledDataBox>
              <Header>
                <div>Hình ảnh</div>
              </Header>
              <ReviewImageUpload
                label="Ảnh cơ sở"
                error={errors?.image?.message}
                file={fileCard}
                fileRemove={handleAvatarRemove}
                disabled={isCreating}
              >
                <FileInput
                  id="image"
                  accept="image/*"
                  label="Chọn ảnh"
                  disabled={isCreating}
                  {...register("image", {
                    required: "Vui lòng thêm hình ảnh cho cơ sở"
                  })}
                  onChange={handleAvatarChange}
                />
              </ReviewImageUpload>
            </StyledDataBox>

            <StyledDataBox>
              <Header>
                <div>
                  Khu vực
                </div>
              </Header>
              <CustomFormRow error={areaError}>
                <FormSelect
                  id="areaId"
                  placeholder='Chọn khu vực'
                  disabled={isCreating}
                  onChange={handleAreaOptions}
                  options={areaOptions}
                />
              </CustomFormRow>
            </StyledDataBox>

            <StyledDataBox>
              <Header>
                <div>Thời gian làm việc</div>
              </Header>
              <TimeFrameContainer>
                <TimeFrameHalf>
                  <CustomFormRow label="Mở cửa" error={errors?.openingHours?.message}>
                    <Input
                      type="time"
                      id="openingHours"
                      disabled={isCreating}
                      {...register("openingHours", {
                        required: "Vui lòng thêm giờ",
                      })}
                    />
                  </CustomFormRow>
                </TimeFrameHalf>

                <TimeFrameHalf>
                  <CustomFormRow
                    label="Đóng cửa"
                    error={errors?.closingHours?.message}
                  >
                    <Input
                      type="time"
                      id="closingHours"
                      disabled={isCreating}
                      {...register("closingHours", {
                        required: "Vui lòng thêm giờ",
                        validate: validateClosingTime,
                      })}
                    />
                  </CustomFormRow>
                </TimeFrameHalf>
              </TimeFrameContainer>
            </StyledDataBox>
          </RightFormHalf>
        </CampusFormContainer>

        <CreateUpdateButton
          onClick={handleSubmit(onSubmit, onError)}
          isLoading={isCreating}
          label="Tạo cơ sở mới" />
      </Form>
    </div>
  );
}

export default CampusFormCreate;


