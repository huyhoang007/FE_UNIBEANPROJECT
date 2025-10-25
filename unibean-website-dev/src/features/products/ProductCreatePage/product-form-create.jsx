import { Card } from "antd";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AiFillExclamationCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import styled, { css } from "styled-components";
import ButtonText from "../../../ui/ButtonText";
import Input from "../../../ui/Input";
import Textarea from "../../../ui/Textarea";
import { CreateUpdateButton } from "../../../ui/custom/Button/Button";
import { CustomFormRow } from "../../../ui/custom/Form/InputItem/CustomFormItem";
import { FormSelect } from "../../../ui/custom/Select/SelectBox/SelectForm";
import  UploadImage  from "../../../ui/custom/Upload/UploadImage";
import { useFilterCategory } from "../useFilterCategory";
import "./product-form-create.scss";
import { useCreateProduct } from "./useCreateProduct";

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

const ProductFormContainer = styled.div`
  display: flex;
  gap: 3rem;
`;

const LeftFormHalf = styled.div`
  flex: 3;
`;

const RightFormHalf = styled.div`
  flex: 2;
`;

const Error = styled.div`
  font-size: 1.4rem;
  color: var(--color-red-700);
  display: flex;
  background: none;
  border: none;
  gap: 0.5rem;
`;

const StyledIcon = styled.div`
  background: none;
  border: none;
  transition: all 0.2s;

  & svg {
    width: 2rem;
    height: 2rem;
    transition: all 0.3s;
  }
`;

function ProductFormCreate() {
    const { isCreating, createNewProduct } = useCreateProduct();
    const { categories } = useFilterCategory();
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [categoryError, setCategoryError] = useState("");
    const [image, setImage] = useState([]);
    const navigate = useNavigate();

    const getDataSelectBox = () => {
        if (categories && Array.isArray(categories)) {
            const filteredCategories = categories.filter(c => c.state);
            if (filteredCategories.length > 0) {
                setCategoryOptions(filteredCategories.map(c => ({ value: c.id, label: c.categoryName })));
            }
        }
    };

    useEffect(() => {
        // Gọi hàm getCategories khi categories thay đổi
        getDataSelectBox();
    }, [categories]);

    const { register, handleSubmit, reset, getValues, setValue, formState } =
        useForm({
            defaultValues: {}
        });
    const { errors } = formState;

    const handleCategoryOptions = (value) => {
        setValue("categoryId", value, {
            shouldDirty: true,
            shouldValidate: true,
        });
        setCategoryError("");
    }

    //Hàm lấy giá trị của image cho tạo mới product
    const handleImageChange = (e) => {
        const fileList = e && e.fileList;
        if (fileList) {
            setImage(fileList);
            setValue("productImages", fileList, {
                shouldDirty: true,
                shouldValidate: true,
            });
        } else {
            setImage(null);
        }
    };

    function onSubmit(data) {
        if (!data.categoryId) {
            setCategoryError("Vui lòng chọn loại sản phẩm");
            return;
        }
        else {
            setCategoryError("");
        }
        createNewProduct(
            { ...data, productImages: image }
        );
    }

    function onError(errors) {
        console.log(errors);
    }

    return (
        <>
            <div className="btn-header">
                <div>
                    <ButtonText onClick={() => navigate('/products')}>&larr; Quay lại</ButtonText>
                </div>
            </div>

            <Form
                onSubmit={handleSubmit(onSubmit, onError)}>
                <ProductFormContainer>
                    <LeftFormHalf>
                        <StyledDataBox>
                            <Header>
                                <div>
                                    Thông tin cơ bản
                                </div>
                            </Header>
                            <CustomFormRow
                                label="Tên sản phẩm"
                                error={errors?.productName?.message}>
                                <Input
                                    type="text"
                                    id="productName"
                                    disabled={isCreating}
                                    placeholder="Nhập tên sản phẩm..."
                                    {...register("productName", {
                                        required: "Vui lòng nhập tên sản phẩm",
                                        validate: {
                                            noWhiteSpace: (value) =>
                                                value.trim().length >= 3 ||
                                                "Tên sản phẩm ít nhất 3 kí tự"
                                        },
                                        maxLength: {
                                            value: 50,
                                            message: "Tên sản phẩm tối đa 50 kí tự"
                                        }
                                    })}
                                />
                            </CustomFormRow>

                            <CustomFormRow
                                label="Trọng lượng (kg)"
                                error={errors?.weight?.message}>
                                <Input
                                    type="text"
                                    id="weight"
                                    disabled={isCreating}
                                    placeholder="Nhập trọng lượng..."
                                    {...register("weight", {
                                        required: "Vui lòng nhập trọng lượng",
                                        maxLength: {
                                            value: 5,
                                            message: "Trọng lượng không được vượt quá 5 kí tự"
                                        },
                                        pattern: {
                                            value: /^\d*\.?\d*$/,
                                            message: "Sai định dạng. Vui lòng nhập số nguyên hoặc số thập phân."
                                        }
                                    })}
                                />
                            </CustomFormRow>

                            <CustomFormRow
                                label="Giá tiền"
                                error={errors?.price?.message}>
                                <Input
                                    type="number"
                                    id="price"
                                    disabled={isCreating}
                                    placeholder="Nhập giá tiền..."
                                    {...register("price", {
                                        required: "Vui lòng nhập giá tiền của sản phẩm",
                                        min: {
                                            value: 1,
                                            message: "Giá tiền phải lớn hơn 0"
                                        },
                                        max: {
                                            value: 1000000,
                                            message: "Giá tiền không được vượt quá 1 triệu"
                                        },
                                        pattern: {
                                            value: /^[0-9]+([0-9]{1,8})?$/,
                                            message: "Giá tiền không được chứa kí tự thập phân"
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
                                <div>
                                    Hình ảnh
                                </div>
                            </Header>
                            <Card className="card-product-media">
                                <UploadImage
                                    name="productImages"
                                    getImage={handleImageChange}
                                    beforeUpload={(fileList) => {
                                        const updatedImageList = [...image, ...fileList];
                                        setValue("productImages", { ...image, updatedImageList });
                                        return false;
                                    }}
                                    {...register("productImages", {
                                        required: "Vui lòng thêm hình ảnh cho sản phẩm"
                                    })}
                                    disabled={isCreating}
                                />
                                {errors?.productImages && (
                                    <Error>
                                        <StyledIcon>
                                            <AiFillExclamationCircle />
                                        </StyledIcon>
                                        {errors?.productImages?.message}
                                    </Error>
                                )}
                            </Card>
                        </StyledDataBox>
                    </LeftFormHalf>
                    <RightFormHalf>
                        <StyledDataBox>
                            <Header>
                                <div>
                                    Thể loại sản phẩm
                                </div>
                            </Header>
                            <CustomFormRow error={categoryError}>
                                <FormSelect
                                    id="categoryId"
                                    placeholder='Chọn thể loại'
                                    disabled={isCreating}
                                    onChange={handleCategoryOptions}
                                    options={categoryOptions}
                                />
                            </CustomFormRow>
                        </StyledDataBox>

                        <StyledDataBox>
                            <CustomFormRow
                                label="Tồn kho"
                                error={errors?.quantity?.message}>
                                <Input
                                    type="number"
                                    id="quantity"
                                    disabled={isCreating}
                                    placeholder="Nhập số lượng..."
                                    {...register("quantity", {
                                        required: "Vui lòng nhập số lượng sản phẩm",
                                        min: {
                                            value: 1,
                                            message: "Số lượng phải lớn hơn 0"
                                        },
                                        max: {
                                            value: 10000,
                                            message: "Số lượng không được vượt quá 10.000"
                                        },
                                        pattern: {
                                            value: /^[0-9]+([0-9]{1,5})?$/,
                                            message: "Số lượng không được có kí tự thập phân"
                                        }
                                    })}
                                />
                            </CustomFormRow>
                        </StyledDataBox>
                    </RightFormHalf>
                </ProductFormContainer>

                <CreateUpdateButton
                    onClick={handleSubmit(onSubmit, onError)}
                    isLoading={isCreating}
                    label="Tạo sản phẩm mới" />
            </Form>
        </>
    );
};

export default ProductFormCreate;