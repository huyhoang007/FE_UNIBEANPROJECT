import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import storageService from "../../../services/storageService";
import Form from "../../../ui/Form";
import FormRow from "../../../ui/FormRow";
import Input from "../../../ui/Input";
import Textarea from "../../../ui/Textarea";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import { FormSelect } from "../../../ui/custom/Select/SelectBox/SelectForm";
import { useFilterBrand } from "../useFilterBrand";
import { useCreateRequest } from "./useCreateRequest";


function CreateRequestForm({ onCloseModal }) {
    const { isCreating, createRequest } = useCreateRequest();
    const { brands } = useFilterBrand();
    const [brandsOptions, setBrandsOptions] = useState([]);
    const [brandErrors, setBrandErrors] = useState("");
    const adminId = storageService.getLoginId();

    const getDataSelectBox = () => {
        if (brands && Array.isArray(brands)) {
            const filteredBrands = brands.filter(c => c.state);
            if (filteredBrands.length > 0) {
                setBrandsOptions(filteredBrands.map(c => ({ value: c.id, label: c.brandName })));
            }
        }
    };

    useEffect(() => {
        getDataSelectBox();
    }, [brands]);

    const { register, handleSubmit, reset, getValues, setValue, formState } =
        useForm({
            defaultValues: {},
        });
    const { errors } = formState;

    const handleBrandOptions = (selectedOption) => {
        setValue("brandId", selectedOption, {
            shouldDirty: true,
            shouldValidate: true,
        });
        setBrandErrors("");
    }

    function onSubmit(data) {
        if (!data.brandId) {
            setBrandErrors("Vui lòng chọn thương hiệu");
            return;
        }
        else {
            setBrandErrors("");
        }
        createRequest(
            { adminId: adminId, newRequestData: { ...data, state: true } },
            {
                onSuccess: (data) => {
                    reset();
                    onCloseModal?.();
                },
            }
        );
    }
    function onError(errors) {
        console.log(errors);
    }

    return (
        <Form
            onSubmit={handleSubmit(onSubmit, onError)}
            type={"modal"}
        >
            <FormRow label="Tên thương hiệu" error={brandErrors}>
                <FormSelect
                    id="brandId"
                    placeholder='Chọn thương hiệu'
                    disabled={isCreating}
                    onChange={handleBrandOptions}
                    options={brandsOptions}
                />
            </FormRow>

            <FormRow label="Số đậu" error={errors?.amount?.message}>
                <Input
                    type="number"
                    id="amount"
                    placeholder="Nhập số đậu muốn nạp..."
                    disabled={isCreating}
                    {...register("amount", {
                        required: "Vui lòng nhập số đậu",
                        maxLength: {
                            value: 10,
                            message: "Số đậu tối đa 10 số"
                        },
                        pattern: {
                            value: /^[1-9]+([0-9]{1,10})?$/,
                            message: "Số đậu phải lớn hơn 0 và không có kí tự thập phân"
                        },
                    })}
                />
            </FormRow>

            <FormRow label="Mô tả" error={errors?.description?.message}>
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
                        },
                    })}
                />
            </FormRow>

            <FormRow>
                <ButtonCustom
                    $variations="secondary"
                    type="reset"
                    onClick={() => onCloseModal?.()}
                    disabled={isCreating}
                >
                    Hủy bỏ
                </ButtonCustom>
                <ButtonCustom disabled={isCreating}>
                    Tạo yêu cầu
                </ButtonCustom>
            </FormRow>
        </Form>
    );
}

export default CreateRequestForm;
