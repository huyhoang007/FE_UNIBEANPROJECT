import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import styled, { css } from "styled-components";
import { useMoveBack } from "../../../hooks/useMoveBack";
import ButtonText from "../../../ui/ButtonText";
import FileInput from "../../../ui/FileInput";
import Input from "../../../ui/Input";
import Spinner from "../../../ui/Spinner";
import SpinnerMini from "../../../ui/SpinnerMini";
import Textarea from "../../../ui/Textarea";
import { CreateUpdateButton } from "../../../ui/custom/Button/Button";
import { CustomFormRow } from "../../../ui/custom/Form/InputItem/CustomFormItem";
import { SelectForm, SelectFormState } from "../../../ui/custom/Select/SelectBox/SelectForm";
import { ReviewImageUpload } from "../../../ui/custom/Upload/UploadImage";
import { useAreaFilter } from "../../universities/UniversityDetailsPage/university-campus/campus-form/useAreaFilter";
import { useUpdateStore } from "./useUpdateStore";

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

function StoreFormUpdate() {
    const moveBack = useMoveBack();
    const { isEditing, isLoading, editStore } = useUpdateStore();
    const location = useLocation();
    const [storeToEdit, setStoreToEdit] = useState(location.state?.store);
    const { areas } = useAreaFilter();
    const [areaOptions, setAreaOptions] = useState([]);
    const [areaValid, setAreaValid] = useState(null);
    const [fileCard, setFileCard] = useState(null);

    const {
        id: editId,
        openingHours,
        closingHours,
        ...editValues
    } = storeToEdit;

    const getDataSelectBox = () => {
        if (areas && Array.isArray(areas)) {
            const filteredAreas = areas.filter(c => c.state);
            if (filteredAreas.length > 0) {
                setAreaOptions(filteredAreas.map(c => ({ value: c.id, label: c.areaName })));
                const check = filteredAreas.find((area) => area.id === editValues.areaId);
                if (check) {
                    setAreaValid(check.id);
                }
            }
        }
    };

    useEffect(() => {
        getDataSelectBox();
    }, [areas]);

    const { register, handleSubmit, reset, getValues, setValue, formState } =
        useForm({
            defaultValues: editValues
        });
    const { errors } = formState;

    const handleAreaOptions = (selectedOption) => {
        setValue("areaId", selectedOption, {
            shouldDirty: true,
            shouldValidate: true,
        });
    }

    const handleAvatarChange = (event) => {
        const selectedFile = event.target.files[0];
        setFileCard(selectedFile);
    };

    const handleAvatarRemove = () => {
        setFileCard(null);
        setValue("avatar", editValues?.avatar);
    };

    if (isLoading) return <Spinner />

    const validateClosingTime = (value) => {
        const openingTime = getValues("openingHours");
        return (
            value > openingTime || "Thời gian đóng cửa phải sau thời gian mở cửa"
        );
    };

    const formattedOpeningHours = openingHours ? openingHours.slice(0, 5) : "";
    const formattedClosingHours = closingHours ? closingHours.slice(0, 5) : "";

    function onSubmit(data) {
        const avatar = typeof data.avatar === "string" ? data.avatar : data.avatar[0];
        editStore(
            { storeData: { ...data, avatar } },
            {
                onSuccess: (data) => {
                    setStoreToEdit(data);
                }
            }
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
                                label="Tên Cửa Hàng"
                                error={errors?.storeName?.message}>
                                <Input
                                    type="text"
                                    id="storeName"
                                    disabled={isEditing}
                                    placeholder="Nhập tên cửa hàng"
                                    {...register("storeName", {
                                        required: "Vui lòng nhập tên cửa hàng",
                                        validate: {
                                            noWhiteSpace: (value) =>
                                                value.trim().length >= 3 ||
                                                "Tên cửa hàng phải chứa ít nhất 3 kí tự"
                                        },
                                        maxLength: {
                                            value: 50,
                                            message: "Tên cửa hàng tối đa 50 kí tự"
                                        },
                                    })}
                                />
                            </CustomFormRow>

                            <CustomFormRow label="Mô tả" error={errors?.description?.message}>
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
                                            message: "Mô tả tối đa 500 kí tự",
                                        },
                                    })}
                                />
                            </CustomFormRow>

                            <CustomFormRow label="Địa chỉ" error={errors?.address?.message}>
                                <Input
                                    type="text"
                                    id="address"
                                    disabled={isEditing}
                                    placeholder="Số nhà, đường, thôn/xóm/ấp, tổ/khu phố"
                                    {...register("address", {
                                        required: "Vui lòng nhập địa chỉ",
                                        validate: {
                                            noWhiteSpace: (value) =>
                                                value.trim().length >= 3 ||
                                                "Địa chỉ không hợp lệ"
                                        },
                                        maxLength: {
                                            value: 100,
                                            message: "Địa chỉ tối đa 100 kí tự",
                                        },
                                    })}
                                />
                            </CustomFormRow>
                        </StyledDataBox>

                        <StyledDataBox>
                            <Header>
                                <div>
                                    Khu vực
                                </div>
                            </Header>
                            {
                                areaOptions.length > 0 ? (
                                    <CustomFormRow error={errors?.areaId?.message}>
                                        <SelectForm
                                            id="areaId"
                                            value={editValues.areaId === areaValid
                                                ? editValues.areaId
                                                : "Khu vực không hợp lệ, vui lòng cập nhật"}
                                            {...register("areaId")}
                                            disabled={isEditing}
                                            onChange={handleAreaOptions}
                                            options={areaOptions}
                                        />
                                    </CustomFormRow>
                                ) : (
                                    <SpinnerMini />
                                )
                            }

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
                                            defaultValue={formattedOpeningHours}
                                            disabled={isEditing}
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
                                            defaultValue={formattedClosingHours}
                                            disabled={isEditing}
                                            {...register("closingHours", {
                                                required: "Vui lòng thêm giờ",
                                                validate: validateClosingTime,
                                            })}
                                        />
                                    </CustomFormRow>
                                </TimeFrameHalf>
                            </TimeFrameContainer>
                        </StyledDataBox>
                    </LeftFormHalf>

                    <RightFormHalf>
                        <StyledDataBox>
                            <Header>
                                <div>Hình ảnh</div>
                            </Header>
                            <ReviewImageUpload
                                label="Ảnh cửa hàng"
                                error={errors?.avatar?.message}
                                file={fileCard}
                                fileRemove={handleAvatarRemove}
                                disabled={isEditing}
                                image={editValues?.avatar}
                                edit={true}
                            >
                                <FileInput
                                    id="avatar"
                                    accept="image/*"
                                    label="Chọn ảnh"
                                    disabled={isEditing}
                                    {...register("avatar", {
                                        required:
                                            !getValues("avatar") || getValues("avatar").length === 0
                                                ? "Vui lòng thêm hình ảnh cho cửa hàng"
                                                : false,
                                    })}
                                    onChange={handleAvatarChange}
                                />
                            </ReviewImageUpload>
                        </StyledDataBox>

                        <StyledDataBox>
                            <Header>
                                <div>
                                    Trạng thái hoạt động
                                </div>
                            </Header>
                            <CustomFormRow>
                                <SelectFormState
                                    id="state"
                                    disabled={isEditing}
                                    value={editValues?.state === true ? "Hoạt động" : "Không hoạt động"}
                                    {...register("state")}
                                    options={[
                                        editValues?.state === true
                                            ? { value: "false", label: "Không hoạt động" }
                                            : { value: "true", label: "Hoạt động" }]
                                    }
                                    onChange={(selectedOption) => {
                                        setValue("state", selectedOption, {
                                            shouldDirty: true,
                                            shouldValidate: true,
                                        });
                                    }}
                                />
                            </CustomFormRow>
                        </StyledDataBox>
                    </RightFormHalf>
                </CampusFormContainer>

                <CreateUpdateButton
                    onClick={handleSubmit(onSubmit, onError)}
                    isLoading={isEditing}
                    label="Lưu thay đổi" />
            </Form>
        </div>
    );
}

export default StoreFormUpdate;


