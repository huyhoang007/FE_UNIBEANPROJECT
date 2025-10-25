import { Card } from "antd";
import imgDefaultVoucher from "../../../assets/images/coupon.png";
import greenBean from "../../../assets/images/dauxanh.png";
import { useImageValidity } from "../../../utils/helpers";
import "./scss/activity-image.scss";
import { useActivityDetails } from "./useActivityDetails";

function ActivityVoucherImage() {
    const {
        isLoading,
        activity
    } = useActivityDetails();
    const voucherImage = activity && activity.voucherImage;
    const isValidImages = useImageValidity(activity, voucherImage);

    if (isLoading) return;

    return (
        <Card className="voucher-details-activity-card">
            <div className="voucher-card-item">
                <div className="image-voucher">
                    <img src={isValidImages.find(image => true) ? voucherImage : imgDefaultVoucher} alt="" />
                </div>
            </div>
            <div>
                <div className="voucher-name-item">
                    {activity.voucherName}
                </div>

                <div className="price-voucher-container">
                    <div className="voucher-price-infor">
                        <label>Giá voucher</label>
                        <span className="voucher-price-item">
                            {activity.voucherPrice.toLocaleString("vi-VN")}{" "}
                            <img
                                className="shape-avatar-product-bean"
                                src={greenBean}
                            ></img>
                        </span>
                    </div>
                    <div className="voucher-price-infor">
                        <label>Tỉ lệ chuyển đổi</label>
                        <span className="voucher-price-item">
                            x{activity.voucherRate}
                        </span>
                    </div>
                </div>
            </div>
        </Card>
    );
}

export default ActivityVoucherImage;