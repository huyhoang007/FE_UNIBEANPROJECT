import { Card, Col, Row } from "antd";
import Title from "antd/lib/typography/Title";
import styled from "styled-components";
import ActivityFilter from "../../features/activities/ActivityPage/activity-filter";
import ActivityList from "../../features/activities/ActivityPage/activity-list";
import ActivitySearch from "../../features/activities/ActivityPage/activity-search";
import { ActivityProvider } from "../../features/activities/ActivityPage/useActivity";

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

function ActivityPage() {
    return (
        <ActivityProvider>
            <Container>
                <Title level={2}>
                    Danh sách hoạt động
                </Title>
                <div className="title-table-list">
                    <div>
                        <ActivityFilter />
                    </div>
                    <div>
                        <ActivitySearch />
                    </div>
                </div>

                <div className="tabled">
                    <Row gutter={[24, 0]}>
                        <Col xs="24" xl={24}>
                            <Card
                                bordered={false}
                                className="criclebox tablespace mb-24"
                            >
                                <ActivityList />
                            </Card>
                        </Col>
                    </Row>
                </div>
            </Container>
        </ActivityProvider>
    );
};

export default ActivityPage;