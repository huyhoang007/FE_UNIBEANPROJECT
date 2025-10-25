import { Card, Col, Row } from "antd";
import Title from "antd/lib/typography/Title";
import StaffFilter from "../../features/staffs/StaffPage/staff-filter/staff-filter";
import StaffSearch from "../../features/staffs/StaffPage/staff-search/staff-search";
import { StaffProvider } from "../../features/staffs/StaffPage/useStaff";

function StaffPage() {
    return (
        <StaffProvider>
            <div className="title-table-list">
                <Title className="title-name-table-list" level={2}>
                    Danh sách nhân viên
                </Title>
                <StaffSearch />
            </div>

            <div className="tabled">
                <Row gutter={[24, 0]}>
                    <Col xs="24" xl={24}>
                        <Card
                            bordered={false}
                            className="criclebox tablespace mb-24"
                        >
                            <StaffFilter />
                        </Card>
                    </Col>
                </Row>
            </div>
        </StaffProvider>
    );
};

export default StaffPage;