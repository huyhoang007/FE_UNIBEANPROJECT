import { Card, Col, Row } from "antd";
import Title from "antd/lib/typography/Title";
import styled from "styled-components";
import RequestList from "../../features/requests/RequestPage/request-list";
import SearchRequest from "../../features/requests/RequestPage/search-request";
import { RequestProvider } from "../../features/requests/RequestPage/useRequest";
import RequestFilter from "../../features/requests/RequestPage/request-filter";

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

function RequestPage() {
    return (
        <RequestProvider>
            <Container>
                <div className="title-table-list">
                    <Title level={2}>
                        Danh sách yêu cầu
                    </Title>
                    <div>
                        <SearchRequest />
                    </div>
                </div>

                <div className="tabled">
                    <Row gutter={[24, 0]}>
                        <Col xs="24" xl={24}>
                            <Card
                                bordered={false}
                                className="criclebox tablespace mb-24"
                                extra={<RequestFilter />}
                            >
                                <RequestList />
                            </Card>
                        </Col>
                    </Row>
                </div>
            </Container>
        </RequestProvider>
    );
};

export default RequestPage;