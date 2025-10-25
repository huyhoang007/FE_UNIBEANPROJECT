import { Card, Col, Row } from "antd";
import Title from "antd/lib/typography/Title";
import { useNavigate } from "react-router-dom";
import ActivityDescription from "../../features/activities/ActivityDetailsPage/activity-description";
import ActivityVoucherImage from "../../features/activities/ActivityDetailsPage/activity-image";
import ButtonText from "../../ui/ButtonText";

function ActivityDetailsPage() {
    const navigate = useNavigate();

    return (
        <>
            <div className="title-table-list">
                <Title className="title-name-table-list" level={2}>
                    Chi tiết hoạt động
                </Title>
            </div>
            <div className="btn-header">
                <ButtonText onClick={() => navigate('/activities')}>&larr; Quay lại</ButtonText>
            </div>

            <Row className="campaign-row-tab">
                <Col xl={24}>
                    <Card className="product-details-card">
                        <div className="d-flex">
                            <Col xl={11} className="d-flex align-items-center justify-content-center">
                                <ActivityVoucherImage />
                            </Col>
                            <Col xl={13}>
                                <ActivityDescription />
                            </Col>
                        </div>
                    </Card>
                </Col>
            </Row>
        </>
    );
}

export default ActivityDetailsPage;
