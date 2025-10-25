import { Card, Spin } from "antd";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { NextPrevContext } from "../../../context/NextPrevContext";
import storageService from "../../../services/storageService";
import { ButtonNextPrev } from "../../../ui/custom/Button/Button";
import CreateCampaignVoucher from "./create-campaign-voucher";
import { useValidationCreateCampaign } from "./useValidationCreate";

function CampaignVoucherCost() {
    const { current, setCurrent, newCampaign, setNewCampaign } = useContext(NextPrevContext);
    const { isLoading, checkCampaignVoucherCost } = useValidationCreateCampaign();
    const [selectedItemVouchers, setSelectedItemVouchers] = useState([]);
    const [costCampaign, setCostCampaign] = useState(0);
    const brandId = storageService.getLoginId();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const { register, handleSubmit, reset, getValues, setValue, formState } =
        useForm({
            defaultValues: newCampaign ? newCampaign : {}
        });
    const { errors } = formState;

    function onSubmit(data) {
        const checkVoucherCost = {
            brandId: brandId,
            totalIncome: costCampaign,
            campaignDetails: selectedItemVouchers
        }

        checkCampaignVoucherCost(checkVoucherCost);
        setNewCampaign({
            ...newCampaign,
            campaignDetails: selectedItemVouchers,
            cost: costCampaign
        });
    }

    function onSubmitPrev(data) {
        setNewCampaign({
            ...newCampaign,
            campaignDetails: selectedItemVouchers,
            cost: costCampaign
        });
        setCurrent(current - 1);
    }
    function onError(errors) {
        console.log(errors);
    }

    return (
        <>
            <div>
                <Card className="card-noti">
                    <label>⚠️ Lưu ý: </label>
                    <span>
                        Những nội dung dưới đây sau khi tạo chiến dịch sẽ
                        <strong className="note-strong"> không thể chỉnh sửa</strong>, vui lòng kiểm tra trước khi
                        <strong className="note-strong"> xác nhận thông tin</strong>.
                    </span>
                </Card>
            </div>
            <div>
                <CreateCampaignVoucher
                    selectVoucher={setSelectedItemVouchers}
                    cost={setCostCampaign}
                    disabled={isLoading} />
            </div>
            <div className="btn-next-prev">
                <ButtonNextPrev
                    onClick={handleSubmit(onSubmitPrev, onError)}
                    disabled={isLoading}>
                    Quay lại
                </ButtonNextPrev>
                <ButtonNextPrev
                    className="btn-next-form"
                    onClick={handleSubmit(onSubmit, onError)}
                    disabled={isLoading}>
                    {isLoading ? <Spin /> : "Tiếp theo"}
                </ButtonNextPrev>
            </div>
        </>
    );
}

export default CampaignVoucherCost;

