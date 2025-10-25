import { Card, Col, Row } from "antd";
import Title from "antd/lib/typography/Title";
import styled from "styled-components";
import OrderFilter from "../../features/orders/OrderPage/order-filter/order-filter";
import OrderFilterStations from "../../features/orders/OrderPage/order-filter/order-filter-stations";
import OrderList from "../../features/orders/OrderPage/order-list/order-list";
import OrderSearch from "../../features/orders/OrderPage/order-search/order-search";
import { OrderProvider } from "../../features/orders/OrderPage/useOrder";
import "./scss/OrderPage.scss";
import storageService from "../../services/storageService";

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

function OrderPage() {
    const role = storageService.getRoleLogin();
    return (
        <OrderProvider>
            <Container>
                <Title level={2}>
                    Danh sách đơn hàng
                </Title>
                <div className="title-table-list">
                    <div>
                        <OrderFilter />
                    </div>
                    <div>
                        <OrderSearch />
                    </div>
                </div>
                <div className="tabled">
                    <Row gutter={[24, 0]}>
                        <Col xs="24" xl={24}>
                            <Card
                                bordered={false}
                                className="criclebox tablespace mb-24"
                                extra={role === "Admin" && <OrderFilterStations />}
                            >
                                <div className="table-responsive">
                                    <OrderList />
                                </div>
                            </Card>
                        </Col>
                    </Row>
                </div>
            </Container>
        </OrderProvider>
    );
};

export default OrderPage;