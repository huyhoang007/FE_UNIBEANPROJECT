import { Card, Col, Row } from "antd";
import Title from "antd/lib/typography/Title";
import { CustomerOrderHistory } from "../../features/orders/OrderDetailsPage/customer-order-history/customer-order-history";
import { CustomerOrderInfor } from "../../features/orders/OrderDetailsPage/customer-order-infor/customer-order-infor";
import { OrderStatusTracking } from "../../features/orders/OrderDetailsPage/order-status-tracking/order-status-tracking";
import { OrderUpdateState } from "../../features/orders/OrderDetailsPage/update-state-order/update-state-order";
import "./scss/OrderDetailsPage.scss";

function OrderDetailsPage() {
    return (
        <>
            <div className="title-table-list">
                <Title className="title-name-table-list" level={2}>
                    Chi tiết đơn hàng
                </Title>
            </div>
            <div>
                <OrderUpdateState />
                <OrderStatusTracking />
            </div>
            <div className="tabled" style={{marginBottom: 100}}>
                <Row gutter={[24, 0]}>
                    <Col xl={9}>
                        <CustomerOrderInfor />
                    </Col>
                    <Col xl={15}>
                        <Card
                            bordered={false}
                            className="criclebox tablespace mb-24"
                        >
                            <CustomerOrderHistory />
                        </Card>
                    </Col>
                </Row>
            </div>
        </>
    );
};

export default OrderDetailsPage;