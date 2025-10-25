import { useContext, useState } from "react";
import { NextPrevContext } from "../../../context/NextPrevContext";
import { checkValidationBrandId, checkValidationCampaignCD, checkValidationCampaignMSC, checkValidationCampaignTime, checkValidationCampaignTypeId } from "../../../store/api/apiValidations";

export const useValidationCreateCampaign = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { current, setCurrent } = useContext(NextPrevContext);

    const checkCampaignBasic = async (brandId, typeId, time) => {
        try {
            setIsLoading(true);
            const checkBrandId = await checkValidationBrandId(brandId);
            if (checkBrandId === 200) {
                const checkTypeId = await checkValidationCampaignTypeId(typeId);
                if (checkTypeId === 200) {
                    const checkTime = await checkValidationCampaignTime(time);
                    if (checkTime === 200) {
                        setCurrent(current + 1);
                    }
                }
            }
            setIsLoading(false);
        } catch (error) {
            return false;
        }
    };

    const checkCampaignMSC = async (optionMSC) => {
        try {
            setIsLoading(true);
            const checkValidOption = await checkValidationCampaignMSC(optionMSC);
            if (checkValidOption === 200) {
                setCurrent(current + 1);
            }
            setIsLoading(false);
        } catch (error) {
            return false;
        }
    };

    const checkCampaignVoucherCost = async (voucherCost) => {
        try {
            setIsLoading(true);
            const checkValidOption = await checkValidationCampaignCD(voucherCost);
            if (checkValidOption === 200) {
                setCurrent(current + 1);
            }
            setIsLoading(false);
        } catch (error) {
            return false;
        }
    };

    const value = {
        isLoading,
        checkCampaignBasic,
        checkCampaignMSC,
        checkCampaignVoucherCost
    };

    return value;
};