import { useState } from "react";
import toast from "react-hot-toast";
import storageService from "../../services/storageService";
import { sendVerificationCode } from "../../store/api/apiAuthentication";

export const useSendVerification = () => {
    const [isLoading, setIsLoading] = useState(false);
    const formRegister = storageService.getFormRegister();

    const sendVerification = async (email) => {
        try {
            setIsLoading(true);
            const sendVerification = await sendVerificationCode({ email });
            if (sendVerification.status === 201) {
                toast.success("Gửi mã thành công, vui lòng kiểm tra lại email của bạn");
                storageService.setFormRegister({ ...formRegister, hashCode: sendVerification.data });
            }
            setIsLoading(false);
        } catch (error) {
            return false;
        }
    };

    const value = {
        isLoading,
        sendVerification
    };

    return value;
};