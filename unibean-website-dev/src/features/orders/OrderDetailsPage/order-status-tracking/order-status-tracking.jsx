import { Card } from "antd";
import React from "react";
import { formatDateTime } from "../../../../utils/helpers";
import { useOrderDetails } from "../useOrderDetails";
import "./order-status-tracking.scss";

const cart = [
    <svg
        aria-hidden="true"
        width="2.7em"
        height="2.7em"
        focusable="false"
        data-prefix="fas"
        data-icon="cart-shopping"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 576 512"
        className="icon-finished"
        key={7}>
        <path
            fill="#2ECC71"
            d="M0 24C0 10.7 10.7 0 24 0H69.5c22 0 41.5 12.8 50.6 32h411c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3H170.7l5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5H488c13.3 0 24 10.7 24 24s-10.7 24-24 24H199.7c-34.6 0-64.3-24.6-70.7-58.5L77.4 54.5c-.7-3.8-4-6.5-7.9-6.5H24C10.7 48 0 37.3 0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z">
        </path>
    </svg>
];

const processing = [
    <svg
        viewBox="64 64 896 896"
        focusable="false"
        data-icon="field-time"
        width="2.7em"
        height="2.7em"
        aria-hidden="true"
        className="icon-unfinished"
        key={8}>
        <defs><style></style></defs>
        <path
            d="M945 412H689c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h256c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zM811 548H689c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h122c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zM477.3 322.5H434c-6.2 0-11.2 5-11.2 11.2v248c0 3.6 1.7 6.9 4.6 9l148.9 108.6c5 3.6 12 2.6 15.6-2.4l25.7-35.1v-.1c3.6-5 2.5-12-2.5-15.6l-126.7-91.6V333.7c.1-6.2-5-11.2-11.1-11.2z"></path><path d="M804.8 673.9H747c-5.6 0-10.9 2.9-13.9 7.7a321 321 0 01-44.5 55.7 317.17 317.17 0 01-101.3 68.3c-39.3 16.6-81 25-124 25-43.1 0-84.8-8.4-124-25-37.9-16-72-39-101.3-68.3s-52.3-63.4-68.3-101.3c-16.6-39.2-25-80.9-25-124 0-43.1 8.4-84.7 25-124 16-37.9 39-72 68.3-101.3 29.3-29.3 63.4-52.3 101.3-68.3 39.2-16.6 81-25 124-25 43.1 0 84.8 8.4 124 25 37.9 16 72 39 101.3 68.3a321 321 0 0144.5 55.7c3 4.8 8.3 7.7 13.9 7.7h57.8c6.9 0 11.3-7.2 8.2-13.3-65.2-129.7-197.4-214-345-215.7-216.1-2.7-395.6 174.2-396 390.1C71.6 727.5 246.9 903 463.2 903c149.5 0 283.9-84.6 349.8-215.8a9.18 9.18 0 00-8.2-13.3z">
        </path>
    </svg>
];

const shipping = [
    <svg
        width="2.7em"
        height="2.7em"
        aria-hidden="true"
        focusable="false"
        data-prefix="fas"
        data-icon="truck"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 512"
        className="icon-unfinished"
        key={9}>
        <path
            d="M48 0C21.5 0 0 21.5 0 48V368c0 26.5 21.5 48 48 48H64c0 53 43 96 96 96s96-43 96-96H384c0 53 43 96 96 96s96-43 96-96h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V288 256 237.3c0-17-6.7-33.3-18.7-45.3L512 114.7c-12-12-28.3-18.7-45.3-18.7H416V48c0-26.5-21.5-48-48-48H48zM416 160h50.7L544 237.3V256H416V160zM112 416a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm368-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z">
        </path>
    </svg>
];

const check = [
    <svg
        width="2.7em"
        height="2.7em"
        aria-hidden="true"
        focusable="false"
        data-prefix="fas"
        data-icon="list-check"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        className="icon-unfinished"
        key={10}>
        <path
            d="M152.1 38.2c9.9 8.9 10.7 24 1.8 33.9l-72 80c-4.4 4.9-10.6 7.8-17.2 7.9s-12.9-2.4-17.6-7L7 113C-2.3 103.6-2.3 88.4 7 79s24.6-9.4 33.9 0l22.1 22.1 55.1-61.2c8.9-9.9 24-10.7 33.9-1.8zm0 160c9.9 8.9 10.7 24 1.8 33.9l-72 80c-4.4 4.9-10.6 7.8-17.2 7.9s-12.9-2.4-17.6-7L7 273c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l22.1 22.1 55.1-61.2c8.9-9.9 24-10.7 33.9-1.8zM224 96c0-17.7 14.3-32 32-32H480c17.7 0 32 14.3 32 32s-14.3 32-32 32H256c-17.7 0-32-14.3-32-32zm0 160c0-17.7 14.3-32 32-32H480c17.7 0 32 14.3 32 32s-14.3 32-32 32H256c-17.7 0-32-14.3-32-32zM160 416c0-17.7 14.3-32 32-32H480c17.7 0 32 14.3 32 32s-14.3 32-32 32H192c-17.7 0-32-14.3-32-32zM48 368a48 48 0 1 1 0 96 48 48 0 1 1 0-96z">
        </path>
    </svg>
];

const delivered = [
    <svg
        aria-hidden="true"
        focusable="false"
        data-prefix="fas"
        data-icon="user-check"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 512"
        width="2.7em"
        height="2.7em"
        className="icon-unfinished"
        key={12}>
        <path
            d="M96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM0 482.3C0 383.8 79.8 304 178.3 304h91.4C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7H29.7C13.3 512 0 498.7 0 482.3zM625 177L497 305c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L591 143c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z">
        </path>
    </svg>
];

const cancelled = [
    <svg
        fillRule="evenodd"
        viewBox="64 64 896 896"
        focusable="false"
        data-icon="close"
        width="2.7em"
        height="2.7em"
        aria-hidden="true"
        className="icon-unfinished">
        <path
            fill="red"
            d="M799.86 166.31c.02 0 .04.02.08.06l57.69 57.7c.04.03.05.05.06.08a.12.12 0 010 .06c0 .03-.02.05-.06.09L569.93 512l287.7 287.7c.04.04.05.06.06.09a.12.12 0 010 .07c0 .02-.02.04-.06.08l-57.7 57.69c-.03.04-.05.05-.07.06a.12.12 0 01-.07 0c-.03 0-.05-.02-.09-.06L512 569.93l-287.7 287.7c-.04.04-.06.05-.09.06a.12.12 0 01-.07 0c-.02 0-.04-.02-.08-.06l-57.69-57.7c-.04-.03-.05-.05-.06-.07a.12.12 0 010-.07c0-.03.02-.05.06-.09L454.07 512l-287.7-287.7c-.04-.04-.05-.06-.06-.09a.12.12 0 010-.07c0-.02.02-.04.06-.08l57.7-57.69c.03-.04.05-.05.07-.06a.12.12 0 01.07 0c.03 0 .05.02.09.06L512 454.07l287.7-287.7c.04-.04.06-.05.09-.06a.12.12 0 01.07 0z">
        </path>
    </svg>
]

export const OrderStatusTracking = () => {
    const { isLoading, order } = useOrderDetails();
    if (isLoading) return;

    const getIconState = (stateId) => {
        switch (stateId) {
            case 1:
                return cart;
            case 2:
                return check;
            case 3:
                return processing;
            case 4:
                return shipping;
            case 5:
                return delivered;
            case 6:
                return cancelled;
            default:
                return null;
        }
    };

    const getStateDescription = (stateId) => {
        switch (stateId) {
            case 1:
                return 'Bạn vừa đặt hàng';
            case 2:
                return 'Người bán đang xác nhận';
            case 3:
                return 'Chuẩn bị đơn hàng';
            case 4:
                return 'Hàng đã đến nơi';
            case 5:
                return 'Đã nhận';
            case 6:
                return 'Đơn đã bị hủy';
            default:
                return null;
        }
    };


    const OrderStatusTrackers = ({ icons, statusName, description, date }) => {
        return (
            <div className="order-status-tracker">
                <div className={`order-status-tracker-icon ${statusName && date ? 'highlight' : ''}`}>
                    {Array.isArray(icons) && icons?.map((icon, index) => {
                        const updatedIcon = React.cloneElement(icon, {
                            fill:
                                statusName && date && statusName !== 'Đã hủy'
                                    ? '#2ECC71'
                                    : statusName === 'Đã hủy'
                                        ? 'red'
                                        : '#667085',
                            className:
                                statusName && date && statusName !== 'Đã hủy'
                                    ? 'icon-finished'
                                    : statusName === 'Đã hủy'
                                        ? 'icon-cancelled'
                                        : 'icon-unfinished',
                            key: index,
                        });
                        return updatedIcon;
                    })}
                </div>
                <div>
                    <h4 className={`${description && date ? 'title-status-tracker' : ''}`}>{statusName}</h4>
                    <p>{description}</p>
                    <p>{date}</p>
                </div>
            </div>
        );
    };

    const orderStatusList = [
        {
            statusName: '',
            date: '',
            description: 'Bạn vừa đặt hàng',
            icons: cart
        },
        {
            statusName: '',
            date: '',
            description: 'Người bán đang xác nhận',
            icons: check
        },
        {
            statusName: '',
            date: '',
            description: 'Chuẩn bị đơn hàng',
            icons: processing
        },
        {
            statusName: '',
            date: '',
            description: 'Hàng đã đến nơi',
            icons: shipping
        },
        {
            statusName: '',
            date: '',
            description: 'Đã nhận',
            icons: delivered
        },
    ];

    order.stateDetails.forEach((stateDetail, index) => {
        if (index < orderStatusList.length) {
            orderStatusList[index].statusName = stateDetail.stateName;
            orderStatusList[index].date = formatDateTime(stateDetail.dateCreated);
            orderStatusList[index].description = getStateDescription(stateDetail.stateId);
            orderStatusList[index].icons = getIconState(stateDetail.stateId);
        }
    });

    // Tìm vị trí của trạng thái "Đã hủy"
    const cancelledIndex = orderStatusList.findIndex(orderStatus => orderStatus.statusName === "Đã hủy");
    const visibleStatusList = cancelledIndex !== -1
        ? orderStatusList.slice(0, cancelledIndex + 1)
        : orderStatusList;

    return (
        <Card style={{ marginTop: 20 }}>
            <div className="order-status-progress-bar">
                {visibleStatusList.map((orderStatus, index) => (
                     <React.Fragment key={index}>
                        {index !== 0 &&
                            <div
                                className={`order-status-progress-bar-line 
                                ${orderStatus.statusName && orderStatus.date && orderStatus.statusName !== "Đã hủy"
                                        ? 'highlight-progressbar'
                                        : (orderStatus.statusName === "Đã hủy"
                                            ? 'highlight-progressbar-cancelled'
                                            : ""
                                        )}`
                                }>
                            </div>
                        }
                        <OrderStatusTrackers
                            key={index}
                            icons={orderStatus.icons}
                            statusName={orderStatus.statusName}
                            description={orderStatus.description}
                            date={orderStatus.date}
                        />
                   </React.Fragment>
                ))}
            </div>
        </Card>
    );
}