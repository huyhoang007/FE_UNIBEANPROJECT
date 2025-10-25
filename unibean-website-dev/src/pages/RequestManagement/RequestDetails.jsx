import { Col, Row } from "antd";
import Title from "antd/lib/typography/Title";
import { RequestDetails } from "../../features/requests/RequestDetailsPage/request-details";


function RequestDetailsPage() {
    return (
        <>
            <div className="title-table-list">
                <Title className="title-name-table-list" level={2}>
                    Chi tiết yêu cầu
                </Title>
            </div>
            <div className="tabled">
                <Row gutter={[24, 0]}>
                    <Col xl={24}>
                        <RequestDetails />
                    </Col>
                </Row>
            </div>
        </>
    );
};

export default RequestDetailsPage;