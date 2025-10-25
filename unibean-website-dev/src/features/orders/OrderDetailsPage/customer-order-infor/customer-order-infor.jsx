import { Card, Row, Tag } from "antd";
import { formatDateTime, formattedHours } from "../../../../utils/helpers";
import { useOrderDetails } from "../useOrderDetails";
import "./customer-order-infor.scss";

const addedDate = [
    <svg viewBox="64 64 896 896"
        focusable="false"
        data-icon="field-time"
        width="2em"
        height="2em"
        fill="#667085"
        className="icon-order-customer-infor"
        aria-hidden="true"
        key={1}>
        <defs>
            <style></style>
        </defs>
        <path d="M945 412H689c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h256c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zM811 548H689c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h122c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zM477.3 322.5H434c-6.2 0-11.2 5-11.2 11.2v248c0 3.6 1.7 6.9 4.6 9l148.9 108.6c5 3.6 12 2.6 15.6-2.4l25.7-35.1v-.1c3.6-5 2.5-12-2.5-15.6l-126.7-91.6V333.7c.1-6.2-5-11.2-11.1-11.2z"></path><path d="M804.8 673.9H747c-5.6 0-10.9 2.9-13.9 7.7a321 321 0 01-44.5 55.7 317.17 317.17 0 01-101.3 68.3c-39.3 16.6-81 25-124 25-43.1 0-84.8-8.4-124-25-37.9-16-72-39-101.3-68.3s-52.3-63.4-68.3-101.3c-16.6-39.2-25-80.9-25-124 0-43.1 8.4-84.7 25-124 16-37.9 39-72 68.3-101.3 29.3-29.3 63.4-52.3 101.3-68.3 39.2-16.6 81-25 124-25 43.1 0 84.8 8.4 124 25 37.9 16 72 39 101.3 68.3a321 321 0 0144.5 55.7c3 4.8 8.3 7.7 13.9 7.7h57.8c6.9 0 11.3-7.2 8.2-13.3-65.2-129.7-197.4-214-345-215.7-216.1-2.7-395.6 174.2-396 390.1C71.6 727.5 246.9 903 463.2 903c149.5 0 283.9-84.6 349.8-215.8a9.18 9.18 0 00-8.2-13.3z"></path></svg>
];


const customer = [
    <svg
        viewBox="64 64 896 896"
        focusable="false"
        data-icon="user"
        width="2em"
        height="2em"
        fill="#667085"
        className="icon-order-customer-infor"
        aria-hidden="true"
        key={3}>
        <path d="M858.5 763.6a374 374 0 00-80.6-119.5 375.63 375.63 0 00-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 00-80.6 119.5A371.7 371.7 0 00136 901.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 008-8.2c-1-47.8-10.9-94.3-29.5-138.2zM512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362c0-45.9 17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362c0 45.9-17.9 89.1-50.4 121.6S557.9 534 512 534z"></path></svg>
];

const shop = [
    <svg
        aria-hidden="true"
        focusable="false"
        data-prefix="fas"
        data-icon="shop"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 512"
        width="2em"
        height="2em"
        fill="#667085"
        className="icon-order-customer-infor"
        key={11}>
        <path
            fill="#667085"
            d="M36.8 192H603.2c20.3 0 36.8-16.5 36.8-36.8c0-7.3-2.2-14.4-6.2-20.4L558.2 21.4C549.3 8 534.4 0 518.3 0H121.7c-16 0-31 8-39.9 21.4L6.2 134.7c-4 6.1-6.2 13.2-6.2 20.4C0 175.5 16.5 192 36.8 192zM64 224V384v80c0 26.5 21.5 48 48 48H336c26.5 0 48-21.5 48-48V384 224H320V384H128V224H64zm448 0V480c0 17.7 14.3 32 32 32s32-14.3 32-32V224H512z"></path></svg>
];

const studentCode = [
    <svg
        viewBox="64 64 896 896"
        focusable="false"
        data-icon="idcard"
        width="2em"
        height="2em"
        fill="#667085"
        className="icon-order-customer-infor"
        aria-hidden="true"
        key={2}>
        <path
            d="M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zm-40 632H136V232h752v560zM610.3 476h123.4c1.3 0 2.3-3.6 2.3-8v-48c0-4.4-1-8-2.3-8H610.3c-1.3 0-2.3 3.6-2.3 8v48c0 4.4 1 8 2.3 8zm4.8 144h185.7c3.9 0 7.1-3.6 7.1-8v-48c0-4.4-3.2-8-7.1-8H615.1c-3.9 0-7.1 3.6-7.1 8v48c0 4.4 3.2 8 7.1 8zM224 673h43.9c4.2 0 7.6-3.3 7.9-7.5 3.8-50.5 46-90.5 97.2-90.5s93.4 40 97.2 90.5c.3 4.2 3.7 7.5 7.9 7.5H522a8 8 0 008-8.4c-2.8-53.3-32-99.7-74.6-126.1a111.8 111.8 0 0029.1-75.5c0-61.9-49.9-112-111.4-112s-111.4 50.1-111.4 112c0 29.1 11 55.5 29.1 75.5a158.09 158.09 0 00-74.6 126.1c-.4 4.6 3.2 8.4 7.8 8.4zm149-262c28.5 0 51.7 23.3 51.7 52s-23.2 52-51.7 52-51.7-23.3-51.7-52 23.2-52 51.7-52z">
        </path>
    </svg>
];

const timeStation = [
    <svg
        stroke="#667085"
        fill="#667085"
        strokeWidth="0"
        viewBox="0 0 24 24"
        aria-hidden="true"
        height="2em"
        width="2em"
        xmlns="http://www.w3.org/2000/svg"
        key="time-station"
        className="icon-order-customer-infor">
        <path
            fillRule="evenodd"
            d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z"
            clipRule="evenodd">
        </path>
    </svg>
];

const address = [
    <svg
        stroke="#667085"
        fill="#667085"
        strokeWidth="0"
        viewBox="0 0 24 24"
        aria-hidden="true"
        height="2em"
        width="2em"
        key="address-station"
        xmlns="http://www.w3.org/2000/svg"
        className="icon-order-customer-infor">
        <path
            fillRule="evenodd"
            d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
            clipRule="evenodd">
        </path>
    </svg>
];

export const CustomerOrderInfor = () => {
    const { isLoading, order } = useOrderDetails();
    if (isLoading) return;

    const getStatusTagColor = (stateCurrent) => {
        switch (stateCurrent) {
            case "Đặt hàng thành công":
                return 'orange';
            case "Xác nhận đơn hàng":
                return 'purple';
            case "Chuẩn bị đơn hàng":
                return 'volcano';
            case "Hàng đã tới trạm":
                return 'blue';
            case "Đã nhận hàng":
                return 'cyan';
            case "Đã hủy":
                return 'red';
            default:
                return 'default-color'; // Màu mặc định, bạn có thể thay đổi dựa trên thiết kế của bạn
        }
    };

    return (
        <Card className="card-order-customer-infor">
            <Row className="order-customer-info-tag">
                <div className="tag-order-customer">
                    <h4>Đơn Hàng</h4>
                    <Tag className="order-details-tag" color={getStatusTagColor(order.currentStateName)}>
                        {order.currentStateName}
                    </Tag>
                </div>
            </Row>
            <Row className="row-order-details">
                <div className="customer-information-order">
                    <span>{customer}</span>
                    <label>Sinh viên: </label>
                    <p className="label-order-details-p-name">{order.studentName}</p>
                </div>
            </Row>
            <Row className="row-order-details">
                <div className="customer-information-order">
                    <span>{studentCode}</span>
                    <label>Mã số sinh viên: </label>
                    <p className="label-order-details-p-name">{order.studentCode}</p>
                </div>
            </Row>
            <Row className="row-order-details">
                <div className="customer-information-order">
                    <span>{addedDate}</span>
                    <label>Ngày Đặt Hàng: </label>
                    <p>{order.dateCreated && formatDateTime(order.dateCreated)}</p>
                </div>
            </Row>
            <Row className="row-order-details">
                <div className="customer-information-order">
                    <span>{shop}</span>
                    <label>Trạm nhận: </label>
                    <p className="label-order-details-p-name">{order.stationName}</p>
                </div>
            </Row>
            <Row className="row-order-details">
                <div className="customer-information-order">
                    <span>{timeStation}</span>
                    <label>Mở cửa: </label>
                    <p className="label-order-details-p-name">
                        {formattedHours(order.stationOpeningHours) + " - " + formattedHours(order.stationClosingHours)}
                    </p>
                </div>
            </Row>
            <Row className="row-order-details">
                <div className="customer-information-order">
                    <span>{address}</span>
                    <label>Địa chỉ: </label>
                    <p className="label-order-details-address">{order.stationAdress}</p>
                </div>
            </Row>
        </Card>
    );
}