import { Card, Spin } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { NextPrevContext } from "../../../context/NextPrevContext";
import { ButtonNextPrev } from "../../../ui/custom/Button/Button";
import CreateCampaignMajor from "./create-campaign-major";
import CreateCampaignStore from "./create-campaign-store";
import "./scss/campaign-msc.scss";
import { useValidationCreateCampaign } from "./useValidationCreate";

function CampaignMSC() {
    const { current, setCurrent, newCampaign, setNewCampaign } = useContext(NextPrevContext);
    const { isLoading, checkCampaignMSC } = useValidationCreateCampaign();
    const [selectedItemMajors, setSelectedItemMajors] = useState([]);
    const [selectedItemStores, setSelectedItemStores] = useState([]);
    const [selectedItemCampuses, setSelectedItemCampuses] = useState([]);
    const { register, handleSubmit, reset, getValues, setValue, formState } =
        useForm({
            defaultValues: newCampaign ? newCampaign : {}
        });
    const { errors } = formState;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    function onSubmit(data) {
        const checkOptionValid = {
            campaignMajors: selectedItemMajors,
            campaignStores: selectedItemStores,
            campaignCampuses: selectedItemCampuses
        }

        checkCampaignMSC(checkOptionValid);
        setNewCampaign({
            ...newCampaign,
            campaignMajors: selectedItemMajors,
            campaignStores: selectedItemStores,
            campaignCampuses: selectedItemCampuses
        });
    }

    function onSubmitPrev(data) {
        setNewCampaign({
            ...newCampaign,
            campaignMajors: selectedItemMajors,
            campaignStores: selectedItemStores,
            campaignCampuses: selectedItemCampuses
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
                    <div>
                        <label>⚠️ Lưu ý: </label>
                    </div>
                    <div>
                        <span>
                            - Những nội dung dưới đây sau khi tạo chiến dịch sẽ
                            <strong className="note-strong"> không thể chỉnh sửa</strong>, vui lòng kiểm tra trước khi
                            <strong className="note-strong"> xác nhận thông tin</strong>.
                        </span>
                    </div>
                    <div>
                        <span>
                            - Để hiển thị <strong className="note-strong"> cơ sở tổ chức</strong>, vui lòng lựa chọn <strong className="note-strong"> cửa hàng. </strong>
                        </span>
                    </div>
                </Card>
            </div>
            <div className="msc-container">
                <CreateCampaignMajor
                    selectMajor={setSelectedItemMajors}
                    disabled={isLoading} />
                <CreateCampaignStore
                    selectStore={setSelectedItemStores}
                    selectCampus={setSelectedItemCampuses}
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

export default CampaignMSC;