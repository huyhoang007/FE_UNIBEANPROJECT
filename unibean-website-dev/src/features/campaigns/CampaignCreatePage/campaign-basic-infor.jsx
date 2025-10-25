import { Card, DatePicker, Spin } from "antd";
import moment from "moment-timezone";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import styled, { css } from "styled-components";
import { NextPrevContext } from "../../../context/NextPrevContext";
import storageService from "../../../services/storageService";
import FileInput from "../../../ui/FileInput";
import Input from "../../../ui/Input";
import { ButtonNextPrev } from "../../../ui/custom/Button/Button";
import { CustomFormEditorRow, CustomFormRow } from "../../../ui/custom/Form/InputItem/CustomFormItem";
import MyEditor from "../../../ui/custom/Form/TextEditor/MyEditor";
import { FormSelect, SelectForm } from "../../../ui/custom/Select/SelectBox/SelectForm";
import { ReviewImageUpload } from "../../../ui/custom/Upload/UploadImage";
import { useFilterCampaignType } from "../useFilterCampaignTypes";
import { useValidationCreateCampaign } from "./useValidationCreate";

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
    
  overflow: hidden;
  font-size: 1.4rem;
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

const CampaignFormContainer = styled.div`
  display: flex;
  gap: 3rem;
`;

const LeftFormHalf = styled.div`
  flex: 4;
`;

const RightFormHalf = styled.div`
  flex: 2;
`;

const { RangePicker } = DatePicker;

function CampaignBasicInformation() {
    const { isLoading, checkCampaignBasic } = useValidationCreateCampaign();
    const { campaignTypes } = useFilterCampaignType();
    const [campaignTypesOptions, setcampaignTypesOptions] = useState([]);
    const [typeError, setTypeError] = useState("");
    const [fileCard, setFileCard] = useState(null);
    const { newCampaign, setNewCampaign } = useContext(NextPrevContext);
    const brandId = storageService.getLoginId();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const currentDate = new Date();

    const disabledDate = (current) => {
        return current && current < currentDate;
    };

    const handleCalendarChange = (dates) => {
        if (dates && dates.length === 2) {
            setValue('startOn', dates[0]);
            setValue('endOn', dates[1]);
        }
    };

    const getDataSelectBox = () => {
        if (campaignTypes && Array.isArray(campaignTypes)) {
            const filteredCampaignTypes = campaignTypes.filter(c => c.state);
            if (filteredCampaignTypes.length > 0) {
                setcampaignTypesOptions(filteredCampaignTypes.map(c => ({ value: c.id, label: c.typeName })));
            }
        }
    };

    useEffect(() => {
        getDataSelectBox();
    }, [campaignTypes]);

    const { register, handleSubmit, reset, getValues, setValue, formState } =
        useForm({
            defaultValues: newCampaign ? newCampaign : {}
        });
    const { errors } = formState;

    useEffect(() => {
        if (newCampaign?.typeId !== undefined) {
            setValue('typeId', newCampaign?.typeId);
        }
    }, [newCampaign]);

    const handleCampaignTypesOption = (value) => {
        setValue("typeId", value, {
            shouldDirty: true,
            shouldValidate: true,
        });
    }

    const handleCampaignTypesOptionUpdate = (selectedOption) => {
        setValue("typeId", selectedOption, {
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
        setValue("image", newCampaign?.image ? newCampaign?.image : null);
    };

    const handleDescriptionChange = (htmlContent) => {
        setValue("description", htmlContent);
    };

    const handleConditionChange = (htmlContent) => {
        setValue("condition", htmlContent);
    };


    function onSubmit(data) {
        const image = typeof data.image === "string" ? data.image : data.image[0];
        const formattedStartOn = moment(data.startOn).format("YYYY-MM-DD");
        const formattedEndOn = moment(data.endOn).format("YYYY-MM-DD");

        const checkCampaignType = data.typeId;
        if (!data.typeId) {
            setTypeError("Vui lòng chọn loại chiến dịch");
            return;
        }
        else {
            setTypeError("");
        }
        const checkTime = {
            startOn: formattedStartOn,
            endOn: formattedEndOn
        }

        checkCampaignBasic(brandId, checkCampaignType, checkTime);
        setNewCampaign({
            ...data,
            brandId: brandId,
            image: image ? image : newCampaign?.image,
            startOn: formattedStartOn ? formattedStartOn : newCampaign?.startOn,
            endOn: formattedEndOn ? formattedEndOn : newCampaign?.endOn
        });

    }

    function onError(errors) {
        console.log(errors);
    }

    return (
        <>
            <div>
                <Card className="card-noti">
                    <div>
                        <label>⚠️ Lưu ý: </label>
                    </div>
                    <div className="notification-create">
                        <span>
                            - Ở bước 2 và 3, để tạo chiến dịch thành công, bạn cần có sẵn cửa hàng và phiếu ưu đãi hợp lệ trên hệ thống.
                            Nếu bạn đã có sẵn, vui lòng bỏ qua thông báo này.
                        </span>
                        <span>
                            - Xem danh sách cửa hàng của bạn <Link className="link-noti" to={'/stores'}> tại đây</Link>.
                        </span>
                        <span>
                            - Xem phiếu ưu đãi của bạn <Link className="link-noti" to={'/voucher-items'}> tại đây</Link>.
                        </span>
                    </div>
                </Card>
            </div>
            <Form
                onSubmit={handleSubmit(onSubmit, onError)}
            >
                <CampaignFormContainer>
                    <LeftFormHalf>
                        <StyledDataBox>
                            <Header>
                                <div>Thông tin cơ bản </div>
                            </Header>
                            <CustomFormRow
                                label="Tên chiến dịch"
                                error={errors?.campaignName?.message}>
                                <Input
                                    type="text"
                                    id="campaignName"
                                    disabled={isLoading}
                                    placeholder="Nhập tên chiến dịch..."
                                    {...register("campaignName", {
                                        required: "Vui lòng nhập tên chiến dịch",
                                        validate: {
                                            noWhiteSpace: (value) =>
                                                value.trim().length >= 3 ||
                                                "Tên chiến dịch ít nhất 3 kí tự"
                                        },
                                        maxLength: {
                                            value: 100,
                                            message: "Tên chiến dịch tối đa 100 kí tự"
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
                                    disabled={isLoading}
                                    placeholder="Nhập link website..."
                                    {...register("link")}
                                />
                            </CustomFormRow>

                            <CustomFormEditorRow
                                label="Mô tả"
                                error={errors?.description?.message}>
                                <MyEditor
                                    id="description"
                                    initialContent={newCampaign?.description ? newCampaign.description : ""}
                                    onContentChange={handleDescriptionChange}
                                    {...register("description", {
                                        required: "Vui lòng nhập mô tả",
                                        validate: {
                                            noWhiteSpace: (value) => {
                                                const cleanedValue = value.replace(/\s|&nbsp;/g, "");
                                                return (
                                                    cleanedValue.length >= 10 ||
                                                    "Mô tả ít nhất 3 kí tự"
                                                );
                                            }
                                        },
                                        maxLength: {
                                            value: 1000,
                                            message: "Mô tả tối đa 1000 kí tự"
                                        }
                                    })}
                                    disabled={isLoading}
                                />
                            </CustomFormEditorRow>
                        </StyledDataBox>

                        <StyledDataBox>
                            <CustomFormEditorRow
                                label="Thể lệ chiến dịch"
                                error={errors?.condition?.message}>
                                <MyEditor
                                    id="condition"
                                    initialContent={newCampaign?.condition ? newCampaign.condition : ""}
                                    onContentChange={handleConditionChange}
                                    {...register("condition", {
                                        required: "Vui lòng nhập thể lệ",
                                        validate: {
                                            noWhiteSpace: (value) => {
                                                const cleanedValue = value.replace(/\s|&nbsp;/g, "");
                                                return (
                                                    cleanedValue.length >= 10 ||
                                                    "Thể lệ ít nhất 3 kí tự"
                                                );
                                            }
                                        },
                                        maxLength: {
                                            value: 1000,
                                            message: "Thể lệ tối đa 1000 kí tự"
                                        }
                                    })}
                                    disabled={isLoading}
                                />
                            </CustomFormEditorRow>
                        </StyledDataBox>
                    </LeftFormHalf>

                    <RightFormHalf>
                        <StyledDataBox>
                            <Header>
                                <div>Hình ảnh</div>
                            </Header>
                            <ReviewImageUpload
                                label="Ảnh chiến dịch"
                                error={errors?.image?.message}
                                file={fileCard}
                                fileRemove={handleAvatarRemove}
                                disabled={isLoading}
                                image={newCampaign?.image}
                                edit={false}
                            >
                                <FileInput
                                    id="image"
                                    accept="image/*"
                                    label="Chọn ảnh"
                                    disabled={isLoading}
                                    {...register("image", {
                                        required:
                                            !getValues("image") || getValues("image").length === 0
                                                ? "Vui lòng thêm hình ảnh cho chiến dịch"
                                                : false,
                                    })}
                                    onChange={handleAvatarChange}
                                />
                            </ReviewImageUpload>
                        </StyledDataBox>

                        <StyledDataBox>
                            <Header>
                                <div>
                                    Loại chiến dịch
                                </div>
                            </Header>
                            <CustomFormRow error={typeError}>
                                {newCampaign?.typeId ? (
                                    <SelectForm
                                        id="typeId"
                                        value={newCampaign?.typeId ? newCampaign?.typeId : null}
                                        {...register("typeId")}
                                        disabled={isLoading}
                                        onChange={handleCampaignTypesOptionUpdate}
                                        options={campaignTypesOptions}
                                    />
                                ) : (
                                    <FormSelect
                                        id="typeId"
                                        placeholder='Chọn thể loại'
                                        {...register("typeId")}
                                        disabled={isLoading}
                                        onChange={handleCampaignTypesOption}
                                        options={campaignTypesOptions}
                                    />
                                )}

                            </CustomFormRow>
                        </StyledDataBox>

                        <StyledDataBox>
                            <Header>
                                <div>
                                    Thời gian diễn ra
                                </div>
                            </Header>
                            <CustomFormRow error={errors?.startOn?.message}>
                                <RangePicker
                                    id="startOn"
                                    disabledDate={disabledDate}
                                    onCalendarChange={handleCalendarChange}
                                    defaultValue={newCampaign?.startOn && newCampaign?.endOn
                                        ? [moment(newCampaign?.startOn), moment(newCampaign?.endOn)]
                                        : undefined}
                                    {...register("startOn", {
                                        required: "Vui lòng chọn ngày bắt đầu và kết thúc"
                                    })}
                                    disabled={isLoading}
                                />
                            </CustomFormRow>
                        </StyledDataBox>
                    </RightFormHalf>
                </CampaignFormContainer>
            </Form>

            <div className="btn-next-prev">
                <ButtonNextPrev
                    onClick={handleSubmit(onSubmit, onError)}
                    disabled={isLoading}>
                    {isLoading ? <Spin /> : "Tiếp theo"}
                </ButtonNextPrev>
            </div>
        </>

    );
};

export default CampaignBasicInformation;