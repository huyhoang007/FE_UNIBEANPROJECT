import { Avatar, Table, Typography } from "antd";
import redBean from "../../../../assets/images/daudo.png";
import imgDefaultProduct from "../../../../assets/images/product.png";
import { useImageValidity } from "../../../../utils/helpers";
import { useOrderDetails } from "../useOrderDetails";
import "./customer-order-history.scss";

export const CustomerOrderHistory = () => {
    const { Title } = Typography;
    const { isLoading, order } = useOrderDetails();
    const productImages = order?.orderDetails.map(order => order.productImage);
    const isValidImages = useImageValidity(order?.orderDetails, productImages);

    if (isLoading) return;

    // table code start
    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center"
        },
        {
            title: "Sản Phẩm",
            dataIndex: "productName",
            key: "productName",
            align: "center"
        },
        {
            title: "Chi phí",
            dataIndex: "price",
            key: "price",
            align: "center"
        },
        {
            title: "Số Lượng",
            dataIndex: "quantity",
            key: "quantity",
            align: "center"
        },
        {
            title: "Thành Tiền",
            dataIndex: "amount",
            key: "amount",
            align: "center"
        }
    ];


    const data = order.orderDetails.map((orderHistory, index) => {
        const dataIndex = index + 1;
        const isValid = isValidImages[index];
        const avatarSrc = isValid ? orderHistory.productImage : imgDefaultProduct;

        return {
            key: index,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            productName: (
                <>
                    <Avatar.Group>
                        <Avatar
                            className="shape-avatar-product-order-details"
                            shape="square"
                            src={avatarSrc}
                        ></Avatar>
                        <div>
                            <Title className="product-order-history-customer" level={5}>
                                {orderHistory.productName}
                            </Title>
                        </div>
                    </Avatar.Group>{" "}
                </>
            ),
            price: (
                <>
                    <div className="ant-employed-table-align-order-details-sale">
                        <span>
                            {orderHistory.price.toLocaleString("vi-VN")}
                            <img className="shape-avatar-product-bean" src={redBean} />
                        </span>
                    </div>
                </>
            ),
            quantity: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{orderHistory.quantity}</span>
                    </div>
                </>
            ),
            amount: (
                <>
                    <div className="ant-employed-table-align-order-details-sale">
                        <span>
                            {orderHistory.amount.toLocaleString("vi-VN")}
                            <img className="shape-avatar-product-bean" src={redBean} />
                        </span>
                    </div>
                </>
            )
        }
    });

    const footer = () => {
        return (
            <>
                <div>
                    <div className="ant-employed-table-align">
                        <div className="amount-label-wrapper">
                            <label className="total-order-label">
                                Tổng Cộng: {' '}
                            </label>
                            <span className="total-order-amount">
                                {order.amount.toLocaleString("vi-VN")}
                                <img className="shape-avatar-product-bean" src={redBean} />
                            </span>
                        </div>

                    </div>
                </div>
            </>
        );
    };

    return (
        <div className="table-responsive">
            <Table
                columns={columns}
                dataSource={data}
                pagination={false}
                footer={footer}
                className="order-details-table"
            />
        </div>
    );
}