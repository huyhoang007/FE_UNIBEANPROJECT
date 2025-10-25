import { Avatar, Spin, Tag, Typography } from "antd";
import { HiPencil, HiTrash } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import imgDefaultStaff from "../../../../assets/images/programmer.png";
import Empty from "../../../../ui/Empty";
import Modal from "../../../../ui/Modal";
import { ButtonAction } from "../../../../ui/custom/Button/Button";
import ConfirmDeleteItem from "../../../../ui/custom/Modal/ModalConfirm";
import MyModal from "../../../../ui/custom/Modal/MyModal";
import { TableItem } from "../../../../ui/custom/Table/TableItem";
import { formatPhoneNumber, useImageValidity } from "../../../../utils/helpers";
import StaffFormUpdate from "../../ModalStaffUpdate/staff-form-update";
import { useStaff } from "../useStaff";
import "./staff-list.scss";

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-size: 1.4rem;
`;

function StaffList() {
    const { Title } = Typography;
    const {
        isLoading,
        isDeleting,
        staffs,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort,
        removeStaff,
        isModalVisible,
        setIsModalVisible
    } = useStaff();
    const navigate = useNavigate();

    const staffImages = staffs?.result?.map(staff => staff.avatar);
    const isValidImages = useImageValidity(staffs?.result, staffImages);


    //Hàm xử lí việc sort store theo corresponding fields
    const handleSort = (pagination, filters, sorter) => {
        const sortOrder = sorter.order === "ascend" ? "asc" : "desc";

        switch (sorter.field) {
            case "FullName":
                setSort(`${sorter.field},${sortOrder}`);
                break;
            default:
                // Xử lý các trường hợp khác
                break;
        }
    };

    // table code start
    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center"
        },
        {
            title: "Nhân viên",
            dataIndex: "FullName",
            key: "FullName",
            width: "18%",
            sorter: true
        },
        {
            title: "Trạm phụ trách",
            key: "StationName",
            dataIndex: "StationName"
        },
        {
            title: "Liên hệ",
            dataIndex: "Contact",
            key: "Contact"
        },
        {
            title: "Trạng thái",
            key: "State",
            dataIndex: "State",
            align: "center"
        },
        {
            title: <div className="header-login">Hành động</div>,
            key: "action",
            dataIndex: "action",
        },
    ];

    if (isLoading) {
        return (
            <Spin>
                <TableItem
                    columns={columns}
                    dataSource={[]}
                    pagination={false}
                />
            </Spin>
        );
    }
    if (!staffs?.result?.length) return <Empty resourceName="nhân viên" />

    const data = staffs?.result?.map((staff, index) => {
        const dataIndex = (page - 1) * limit + index + 1;
        const isValid = isValidImages[index];
        const avatarSrc = isValid ? staff.avatar : imgDefaultStaff;

        return {
            key: staff.id,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            FullName: (
                <>
                    <Avatar.Group>
                        <Avatar
                            className="shape-avatar-product"
                            shape="square"
                            src={avatarSrc}
                        />
                        <div className="avatar-info">
                            <Title className="title-product-name" level={5}>{staff.fullName}</Title>
                        </div>
                    </Avatar.Group>{" "}
                </>
            ),
            StationName: (
                <>
                    {staff.stationName !== null ? staff.stationName : "Chưa phụ trách trạm nào"}
                </>
            ),
            Contact: (
                <>
                    <Stacked>
                        <p className="style-p-contact">{staff.email}</p>
                        <p>{formatPhoneNumber(staff.phone)}</p>
                    </Stacked>
                </>
            ),
            State: (
                <>
                    <Tag className="status-tag" color={staff.state ? "cyan" : "error"}>
                        {staff.state ? "Hoạt động" : "Không hoạt động"}
                    </Tag>
                </>
            ),
            action: (
                <>
                    <div className="ant-employed-actions">
                        <div>
                            <MyModal>
                                <MyModal.Open opens="edit">
                                    <ButtonAction>
                                        <HiPencil />
                                    </ButtonAction>
                                </MyModal.Open>
                                <MyModal.Window name="edit">
                                    <StaffFormUpdate staffToEdit={staff} />
                                </MyModal.Window>
                            </MyModal>
                        </div>
                        <div>
                            <Modal>
                                <Modal.Open opens="delete">
                                    <ButtonAction>
                                        <HiTrash />
                                    </ButtonAction>
                                </Modal.Open>
                                <Modal.Window name="delete">
                                    <ConfirmDeleteItem
                                        resourceName="nhân viên"
                                        disabled={isDeleting}
                                        onConfirm={() => {
                                            removeStaff(staff.id);
                                        }}
                                        visible={isModalVisible}
                                        setVisible={setIsModalVisible}
                                    />
                                </Modal.Window>
                            </Modal>
                        </div>
                    </div>
                </>
            )
        }
    });

    const handleRowClick = (record, columnKey) => {
        if (columnKey.target.tagName === "BUTTON"
            || columnKey.target.tagName === "INPUT"
            || columnKey.target.tagName === "TEXTAREA"
            || columnKey.target.tagName === "SELECT"
            || columnKey.target.tagName === "SPAN"
            || columnKey.target.tagName === "DIV"
            || columnKey.target.tagName === "IMG"
            || columnKey.target.tagName === "svg"
            || columnKey.target.tagName === "path") {
            return; // Không thực hiện chuyển hướng
        }

        navigate(`/staffs/${record.key}`);
    };

    return (
        <>
            <Spin spinning={isLoading}>
                <TableItem
                    columns={columns}
                    dataSource={data}
                    handleSort={handleSort}
                    limit={limit}
                    label="Nhân viên / Trang"
                    page={page}
                    elements={staffs?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                    handleRowClick={handleRowClick}
                />
            </Spin>
        </>
    );
};

export default StaffList;

