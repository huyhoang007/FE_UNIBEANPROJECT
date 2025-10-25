import { Avatar, Tag, Typography } from "antd";
import styled from "styled-components";
import redBean from "../../../assets/images/daudo.png";
import greenBean from "../../../assets/images/dauxanh.png";
import imgDefaultStudent from "../../../assets/images/reading.png";
import Spinner from "../../../ui/Spinner";
import { formatDateTime, useImageValidity } from "../../../utils/helpers";
import "./scss/activity-description.scss";
import { useActivityDetails } from "./useActivityDetails";

const TotalIncome = styled.span`
  color: #2ecc71;
  margin-left: 1.5rem;
  font-weight: 600;
  font-size: 17px;
`;

const TotalSpending = styled.span`
  color: red;
  margin-left: 1.5rem;
  font-weight: 600;
  font-size: 17px;
`;

function ActivityDescription() {
    const { Title } = Typography;
    const { isLoading, activity } = useActivityDetails();
    const studentDefaultImages = imgDefaultStudent;
    const studentImage = activity && activity.studentImage;
    const isValidImages = useImageValidity(activity, studentImage);

    if (isLoading) return <Spinner />;

    const getStatusTagColor = (stateCurrent) => {
        switch (stateCurrent) {
            case 1:
                return 'blue';
            case 2:
                return 'cyan';
            case 3:
                return 'volcano';
            default:
                return 'default-color';
        }
    };

    return (
        <>
            <div className="campaign-details-brand">
                <Avatar.Group>
                    <Avatar
                        className="campaign-details-brand-logo"
                        size={80}
                        shape="circle"
                        src={isValidImages.find(image => true) ? studentImage : studentDefaultImages}
                    />
                </Avatar.Group>
                <Title className="campaign-details-title" level={3}>
                    {activity.studentName}
                </Title>

            </div>
            <div className="activity-type-details">
                <div>
                    <label>
                        Hoạt động:
                    </label>
                </div>
                <div className="campaign-tag">
                    <Tag className="campaign-details-status-tag" color={getStatusTagColor(activity.typeId)}>
                        {activity.typeName}
                    </Tag>
                </div>
            </div>
            <div className='activity-details-description-information'>
                <label>
                    Thời gian: {' '}
                </label>
                <span>
                    {formatDateTime(activity.dateCreated)}
                </span>
            </div>
            <div className='campaign-details-brand-information'>
                <div>
                    <label>
                        Chiến dịch: {' '}
                    </label>
                    <span>
                        {activity.campaignName}
                    </span>
                </div>
            </div>
            <div className='activity-details-place-information'>
                <div>
                    <label>
                        Cửa hàng {' '}
                    </label>
                    <span>
                        {activity.storeName}
                    </span>
                </div>

                <span className="separator">|</span>

                <div>
                    <label>
                        Thương hiệu {' '}
                    </label>
                    <span>
                        {activity.brandName}
                    </span>
                </div>
            </div>
            <div>
                <label className="font-amount-activity">
                    Số lượng: {' '}
                </label>
                {activity.walletTypeId === 1 ? (
                    <TotalIncome>
                        {activity.amount.toLocaleString("vi-VN")}
                        <img className="shape-avatar-campaign-bean" src={greenBean} />
                    </TotalIncome>
                ) : (
                    <TotalSpending>
                        {activity.amount.toLocaleString("vi-VN")}
                        <img className="shape-avatar-product-bean" src={redBean} />
                    </TotalSpending>
                )}
            </div>
        </>
    );
};

export default ActivityDescription;