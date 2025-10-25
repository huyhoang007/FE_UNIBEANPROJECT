import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import storageService from "../../services/storageService";
import { sendVerificationCode } from "../../store/api/apiAuthentication";
import { checkValidationEmail, checkValidationPhone, checkValidationUserName } from "../../store/api/apiValidations";

export const useCheckValidation = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [newBrand, setNewBrand] = useState(null);
    const [hashCode, setHashCode] = useState(undefined);

    useEffect(() => {
        if(newBrand) {
            storageService.setFormRegister(newBrand);
        }
    }, [newBrand]);

    if(hashCode) {
        storageService.setFormRegister({...newBrand, hashCode: hashCode});
        navigate('/verification');
    }

    const checkValidateInput = async (userName, phone, email) => {
        try {
            setIsLoading(true);
            const checkUserName = await checkValidationUserName(userName);
            if (checkUserName === 200) {
                const checkPhone = await checkValidationPhone(phone);
                if (checkPhone === 200) {
                    const checkEmail = await checkValidationEmail(email);
                    if (checkEmail === 200) {
                        const sendVerification = await sendVerificationCode({ email });
                        if (sendVerification.status === 201) {
                            setHashCode(sendVerification.data);                          
                        }
                    }
                }
            }
            setIsLoading(false);
        } catch (error) {
            return false;
        }        
    };

    const value = {
        isLoading,
        newBrand,
        setNewBrand,
        checkValidateInput
    };

    return value;
};