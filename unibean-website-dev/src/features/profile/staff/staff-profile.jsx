
import {
    Avatar,
    Card,
    Col,
    Descriptions,
    Row,
    Tag,
    Typography
} from "antd";
import { HiPencil } from "react-icons/hi2";
import BgProfile from "../../../assets/images/bg-profile.jpg";
import Modal from "../../../ui/Modal";
import Spinner from "../../../ui/Spinner";
import { ButtonAction } from "../../../ui/custom/Button/Button";
import StaffFormUpdate from "../../staffs/ModalStaffUpdate/staff-form-update";
import { useStaffProfile } from "./useStaffProfile";

function StaffProfile() {
    const { staff, isLoading } = useStaffProfile();
    const { Title } = Typography;
    if (isLoading) return <Spinner />;

    return (
        <>
            <div
                className="profile-nav-bg"
                style={{ backgroundImage: "url(" + BgProfile + ")" }}
            ></div>

            <Card
                className="card-profile-head"
                bodyStyle={{ display: "none" }}
                title={
                    <Row justify="space-between" align="middle" gutter={[24, 0]}>
                        <Col span={24} md={12} className="col-info">
                            <Avatar.Group>
                                <Avatar className="shape-avatar-profile" src={staff.avatar} />

                                <div className="avatar-info">
                                    <h4 className="font-semibold m-0">{staff.fullName}</h4>
                                    <p className="p-admin-title">Nhân viên</p>
                                </div>
                            </Avatar.Group>
                        </Col>
                    </Row>
                }
            ></Card>

            <Row gutter={[24, 0]}>
                <Col span={24} md={16} className="mb-24">
                    <Card
                        bordered={false}
                        title={
                            <h3 className="font-semibold m-0">
                                Thông tin cá nhân
                            </h3>
                        }
                        className="header-solid h-full card-profile-information"
                        extra={
                            <Modal>
                                <Modal.Open opens="edit">
                                    <ButtonAction>
                                        <HiPencil />
                                    </ButtonAction>
                                </Modal.Open>
                                <Modal.Window name="edit">
                                    <StaffFormUpdate staffToEdit={staff} />
                                </Modal.Window>
                            </Modal>
                        }
                        bodyStyle={{ paddingTop: 0, paddingBottom: 16 }}
                    >
                        <p className="description-profile">
                            {staff.description}
                        </p>
                        <hr className="my-25" />
                        <Descriptions className="layout-description-admin" title="Nhân viên" >
                            <Descriptions.Item label="Họ tên" span={3}>
                                {staff.fullName}
                            </Descriptions.Item>
                            <Descriptions.Item label="Số điện thoại" span={3}>
                                {staff.phone}
                            </Descriptions.Item>
                            <Descriptions.Item label="Email" span={3}>
                                {staff.email}
                            </Descriptions.Item>
                            <Descriptions.Item label="Nơi làm việc" span={3}>
                                Việt Nam
                            </Descriptions.Item>
                        </Descriptions>
                    </Card>
                </Col>
                <Col span={24} md={8} className="mb-24">
                    <Card
                        bordered={false}
                        title={
                            <h3 className="font-semibold m-0">
                                Trạm phụ trách
                            </h3>
                        }
                        className="header-solid h-full"
                        bodyStyle={{ paddingTop: 0, paddingBottom: 16 }}
                    >
                        <Avatar.Group>
                            <Avatar
                                className="shape-avatar-product"
                                shape="square"
                                src={staff.stationImage}
                            />
                            <div className="tag-station-profile">
                                <Title className="title-product-name" level={5}>{staff.stationName}</Title>
                                <Tag className="status-tag" color={staff.state ? "cyan" : "error"}>
                                    {staff.state ? "Hoạt động" : "Không hoạt động"}
                                </Tag>
                            </div>

                        </Avatar.Group>
                    </Card>
                </Col>
            </Row>
        </>
    );
}

export default StaffProfile;
