import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import styled, { css } from "styled-components";
import { useMoveBack } from "../../../hooks/useMoveBack";
import ButtonText from "../../../ui/ButtonText";
import FileInput from "../../../ui/FileInput";
import Input from "../../../ui/Input";
import Textarea from "../../../ui/Textarea";
import { CreateUpdateButton } from "../../../ui/custom/Button/Button";
import { CustomFormRow } from "../../../ui/custom/Form/InputItem/CustomFormItem";
import { FormSelect } from "../../../ui/custom/Select/SelectBox/SelectForm";
import { ReviewImageUpload } from "../../../ui/custom/Upload/UploadImage";
import { useFilterStation } from "../../orders/useFilterStation";
import { useCreateStaff } from "./useCreateStaff";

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

const StaffFormContainer = styled.div`
  display: flex;
  gap: 3rem;
`;

const LeftFormHalf = styled.div`
  flex: 3;
`;

const RightFormHalf = styled.div`
  flex: 2;
`;

function StaffFormCreate() {
    const { isCreating, createNewStaff } = useCreateStaff();
    const { stations } = useFilterStation();
    const [stationOptions, setStationOptions] = useState([]);
    const [stationError, setStationError] = useState("");
    const [fileCard, setFileCard] = useState(null);
    const moveBack = useMoveBack();

    const getDataSelectBox = () => {
        if (stations && Array.isArray(stations)) {
            const filteredStations = stations.filter(c => c.state === "Active");
            if (filteredStations.length > 0) {
                setStationOptions(filteredStations.map(c => ({ value: c.id, label: c.stationName })));
            }
        }
    };

    useEffect(() => {
        getDataSelectBox();
    }, [stations]);

    const { register, handleSubmit, reset, getValues, setValue, formState } =
        useForm({
            defaultValues: {}
        });
    const { errors } = formState;

    const handleStationOptions = (value) => {
        setValue("stationId", value, {
            shouldDirty: true,
            shouldValidate: true,
        });
        setStationError("");
    }

    const handlePhoneInput = (event) => {
        event.target.value = event.target.value.replace(/\D/g, "");
    };

    const handleAvatarRemove = () => {
        setFileCard(null);
        setValue("avatar", null);
    };

    const handleAvatarChange = (event) => {
        const selectedFile = event.target.files[0];
        setFileCard(selectedFile);
    };

    function onSubmit(data) {
        const avatar = typeof data.avatar === "string" ? data.avatar : data.avatar[0];
        if (!data.stationId) {
            setStationError("Vui lòng chọn trạm phụ trách");
            return;
        }
        else {
            setStationError("");
        }
        createNewStaff(
            { ...data, avatar: avatar }
        );
    }

    function onError(errors) {
        console.log(errors);
    }


    return (
        <>
            <div className="btn-header">
                <div>
                    <ButtonText onClick={moveBack}>&larr; Quay lại</ButtonText>
                </div>
            </div>

            <Form
                onSubmit={handleSubmit(onSubmit, onError)}
                type="regular"
            >
                <StaffFormContainer>
                    <LeftFormHalf>
                        <StyledDataBox>
                            <Header>
                                <div>
                                    Thông tin đăng nhập
                                </div>
                            </Header>
                            <CustomFormRow
                                label="Tên tài khoản"
                                error={errors?.userName?.message}>
                                <Input
                                    type="text"
                                    id="userName"
                                    disabled={isCreating}
                                    placeholder="Nhập tên tài khoản..."
                                    {...register("userName", {
                                        required: "Vui lòng nhập tên tài khoản",
                                        maxLength: {
                                            value: 50,
                                            message: "Tên tài khoản tối đa 50 kí tự"
                                        },
                                        pattern: {
                                            value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{5,}$/,
                                            message: 'Tên tài khoản phải chứa ít nhất 5 kí tự, bao gồm chữ cái viết thường và ít nhất một chữ số'
                                        }
                                    })}
                                />
                            </CustomFormRow>

                            <CustomFormRow
                                label="Mật khẩu"
                                error={errors?.password?.message}>
                                <Input
                                    type="password"
                                    id="password"
                                    disabled={isCreating}
                                    placeholder="Nhập mật khẩu..."
                                    {...register("password", {
                                        required: "Vui lòng nhập mật khẩu",
                                        minLength: {
                                            value: 8,
                                            message: "Mật khẩu phải chứa ít nhất 8 kí tự"
                                        },
                                        maxLength: {
                                            value: 50,
                                            message: "Mật khẩu không được vượt quá 50 kí tự"
                                        }
                                    })}
                                />
                            </CustomFormRow>
                        </StyledDataBox>

                        <StyledDataBox>
                            <Header>
                                <div>
                                    Thông tin cơ bản
                                </div>
                            </Header>
                            <CustomFormRow
                                label="Tên Nhân Viên"
                                error={errors?.fullName?.message}>
                                <Input
                                    type="text"
                                    id="fullName"
                                    disabled={isCreating}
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
                                            message: "Tên nhân viên không được vượt quá 50 kí tự"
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
                                            message: "Số điện thoại hợp lệ phải từ 10 đến 11 số"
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

                            <CustomFormRow label="Mô tả" error={errors?.description?.message}>
                                <Textarea
                                    type="text"
                                    id="description"
                                    disabled={isCreating}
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
                                />
                            </CustomFormRow>
                        </StyledDataBox>
                    </LeftFormHalf>
                    <RightFormHalf>
                        <StyledDataBox>
                            <Header>
                                <div>Trạm phụ trách</div>
                            </Header>
                            <CustomFormRow error={stationError}>
                                <FormSelect
                                    id="stationId"
                                    placeholder='Chọn trạm phụ trách'
                                    disabled={isCreating}
                                    onChange={handleStationOptions}
                                    options={stationOptions}
                                />
                            </CustomFormRow>
                        </StyledDataBox>

                        <StyledDataBox>
                            <Header>
                                <div>Hình ảnh</div>
                            </Header>
                            <ReviewImageUpload
                                label="Ảnh đại diện"
                                error={errors?.avatar?.message}
                                file={fileCard}
                                fileRemove={handleAvatarRemove}
                                disabled={isCreating}
                            >
                                <FileInput
                                    id="avatar"
                                    accept="image/*"
                                    label="Chọn ảnh"
                                    disabled={isCreating}
                                    {...register("avatar", {
                                        required: "Vui lòng thêm hình ảnh cho nhân viên"
                                    })}
                                    onChange={handleAvatarChange}
                                />
                            </ReviewImageUpload>
                        </StyledDataBox>
                    </RightFormHalf>
                </StaffFormContainer>

                <CreateUpdateButton
                    onClick={handleSubmit(onSubmit, onError)}
                    isLoading={isCreating}
                    label="Tạo nhân viên" />
            </Form>

        </>
    );
};

export default StaffFormCreate;