import { CloseOutlined, EditOutlined } from "@ant-design/icons";
import { Card } from "antd";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AiFillExclamationCircle } from "react-icons/ai";
import { useParams } from "react-router-dom";
import styled, { css } from "styled-components";
import { useMoveBack } from "../../../hooks/useMoveBack";
import ButtonText from "../../../ui/ButtonText";
import Input from "../../../ui/Input";
import Modal from "../../../ui/Modal";
import Spinner from "../../../ui/Spinner";
import SpinnerMini from "../../../ui/SpinnerMini";
import Textarea from "../../../ui/Textarea";
import { CreateUpdateButton } from "../../../ui/custom/Button/Button";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import { CustomFormRow } from "../../../ui/custom/Form/InputItem/CustomFormItem";
import { ConfirmEditImage } from "../../../ui/custom/Modal/ModalConfirm";
import { SelectForm, SelectFormState } from "../../../ui/custom/Select/SelectBox/SelectForm";
import UploadImage from "../../../ui/custom/Upload/UploadImage";
import { useFilterCategory } from "../useFilterCategory";
import "./product-form-update.scss";
import { useUpdateProduct } from "./useUpdateProduct";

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
  margin-bottom: 100px;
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

function ProductFormUpdate() {
    const { isEditing, editProduct, isLoading,
        productToEdit, setProductToEdit,
        showImages, setShowImages } = useUpdateProduct();
    const { productId } = useParams();
    const moveBack = useMoveBack();
    const { categories } = useFilterCategory();
    const [image, setImage] = useState([]);
    const [categoryOptions, setCategoryOptions] = useState([]);
    const [categoryValid, setCategoryValid] = useState(null);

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

    useEffect(() => {
        if (productToEdit !== null && categoryOptions.length > 0) {
            setValue("productName", productToEdit.productName);
            setValue("price", productToEdit.price);
            setValue("weight", productToEdit.weight);
            setValue("quantity", productToEdit.quantity);
            setValue("state", productToEdit.state);
            setValue("description", productToEdit.description);
            setValue("productImages", productToEdit.productImages);
            setValue("categoryId", productToEdit.categoryId);
            const check = categoryOptions.find((cate) => cate.value === productToEdit?.categoryId);
                if (check) {
                    setCategoryValid(check.value);
                }
                else {
                    setCategoryValid("Thể loại sản phẩm không hợp lệ, vui lòng cập nhật") ;
                }
        }
    }, [productToEdit, categoryOptions]);




    const { register, handleSubmit, reset, getValues, setValue, formState } = useForm();
    const { errors } = formState;

    if (isLoading) return <Spinner />;

    const handleCategoryOptions = (selectedOption) => {
        setValue("categoryId", selectedOption, {
            shouldDirty: true,
            shouldValidate: true,
        });
    }

    //Hàm lấy giá trị của image cho cập nhật image product
    const handleImageChange = (e) => {
        const fileList = e && e.fileList;
        if (fileList) {
            setImage(fileList);
            setValue("productImages", fileList, {
                shouldDirty: true,
                shouldValidate: true,
            });
        }
        else {
            setImage(null);
        }
    };

    const handleModalOk = () => {
        setValue("productImages", null);
        setShowImages(false);
    };

    const handleCancelButtonClick = () => {
        setValue("productImages", productToEdit?.productImages);
        setShowImages(true);
    };

    function onSubmit(data) {
        editProduct(
            { productData: { ...data }, productId: productId },
            {
                onSuccess: (data) => {
                    setProductToEdit(data);
                }
            }
        );
    }

    function onError(errors) {
        console.log(errors);
    }

    const confirmEditImage = () => {
        return (
            <Modal>
                <Modal.Open opens="edit">
                    <ButtonCustom
                        disabled={isEditing}
                        className="btn-edit-image"
                        $icon={<EditOutlined />}>
                        Chỉnh sửa hình ảnh
                    </ButtonCustom>
                </Modal.Open>
                <Modal.Window name="edit">
                    <ConfirmEditImage
                        disabled={isEditing}
                        onConfirm={handleModalOk} />
                </Modal.Window>
            </Modal>
        )
    }

    return (
        <>
            <div className="btn-header">
                <div>
                    <ButtonText onClick={moveBack}>&larr; Quay lại</ButtonText>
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
                                    disabled={isEditing}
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
                                    disabled={isEditing}
                                    placeholder="Nhập trọng lượng..."
                                    {...register("weight", {
                                        required: "Vui lòng nhập trọng lượng",
                                        maxLength: {
                                            value: 5,
                                            message: "Trọng lượng không được vượt quá 5 kí tự"
                                        },
                                        pattern: {
                                            value: /^\d*\.?\d*$/,
                                            message: "Sai định dạng. Vui lòng nhập số nguyên hoặc số thập phân"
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
                                    disabled={isEditing}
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
                                        },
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
                                {
                                    showImages ? (
                                        <>
                                            <div className="container-show-edit-image">
                                                {productToEdit?.productImages?.map((image, index) => (

                                                    <img
                                                        className="image-edit-product"
                                                        key={index}
                                                        src={image}
                                                        alt="image-product"
                                                    />
                                                ))}
                                            </div>
                                        </>
                                    ) : (
                                        <>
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
                                                disabled={isEditing}
                                            />
                                            {
                                                errors?.productImages && (
                                                    <Error>
                                                        <StyledIcon>
                                                            <AiFillExclamationCircle />
                                                        </StyledIcon>
                                                        {errors?.productImages?.message}
                                                    </Error>
                                                )
                                            }
                                        </>
                                    )
                                }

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
                            <CustomFormRow>
                                {
                                    categoryOptions.length > 0 && categoryValid !== null ? (
                                        <SelectForm
                                            id="categoryId"
                                            placeholder='Chọn thể loại'
                                            value={categoryValid}
                                            disabled={isEditing}
                                            onChange={handleCategoryOptions}
                                            options={categoryOptions}
                                        />
                                    ) : (
                                        <SpinnerMini />
                                    )
                                }
                            </CustomFormRow>
                        </StyledDataBox>

                        <StyledDataBox>
                            <Header>
                                <div>
                                    Tồn kho
                                </div>
                            </Header>
                            <CustomFormRow
                                label="Số lượng"
                                error={errors?.quantity?.message}>
                                <Input
                                    type="number"
                                    id="quantity"
                                    disabled={isEditing}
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

                        <StyledDataBox>
                            <Header>
                                <div>
                                    Trạng thái hoạt động
                                </div>
                            </Header>
                            <CustomFormRow>
                                {
                                    productToEdit?.state !== undefined ? (
                                        <SelectFormState
                                            id="state"
                                            disabled={isEditing}
                                            value={productToEdit?.state ? "Hoạt động" : "Không hoạt động"}
                                            {...register("state")}
                                            options={[
                                                productToEdit?.state === true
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
                                    ) : (
                                        <SpinnerMini />
                                    )
                                }

                            </CustomFormRow>
                        </StyledDataBox>
                    </RightFormHalf>
                </ProductFormContainer>

                <CreateUpdateButton
                    onClick={handleSubmit(onSubmit, onError)}
                    isLoading={isEditing}
                    label="Lưu thay đổi" />
            </Form>
            {showImages
                ? confirmEditImage()
                : (
                    <ButtonCustom
                        className="btn-edit-image"
                        $icon={<CloseOutlined />}
                        onClick={handleCancelButtonClick}
                        disabled={isEditing}>
                        Hủy bỏ
                    </ButtonCustom>
                )}
        </>

    );
};

export default ProductFormUpdate;

