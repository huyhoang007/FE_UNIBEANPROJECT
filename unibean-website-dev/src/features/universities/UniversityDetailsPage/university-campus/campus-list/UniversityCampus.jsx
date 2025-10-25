import { Avatar, Spin, Tag, Typography } from "antd";
import { HiPencil, HiTrash } from "react-icons/hi2";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import imgDefaultCampus from "../../../../../assets/images/campus.png";
import Empty from "../../../../../ui/Empty";
import Modal from "../../../../../ui/Modal";
import { ButtonAction } from "../../../../../ui/custom/Button/Button";
import ConfirmDeleteItem from "../../../../../ui/custom/Modal/ModalConfirm";
import { TableItem } from "../../../../../ui/custom/Table/TableItem";
import { formatPhoneNumber, formattedHours, useImageValidity } from "../../../../../utils/helpers";
import { useDeleteCampus } from "./useDeleteCampus";
import { useUniversityCampus } from "./useUniversityCampus";

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const StackedTime = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-weight: 500;
`;

const StackedTimeFrameAbove = styled.span`
  color: #2ecc71;
`;

const StackedTimeFrameBelow = styled.span`
  color: red;
`;

function UniversityCampus() {
    const { Title } = Typography;
    const {
        isLoading,
        universityCampuses,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort,
    } = useUniversityCampus();
    const { isDeleting, removeCampus, isModalVisible, setIsModalVisible } = useDeleteCampus();
    const navigate = useNavigate();

    const campusImages = universityCampuses?.result?.map(campus => campus.image);
    const isValidImages = useImageValidity(universityCampuses?.result, campusImages);

    //Hàm xử lí việc sort store theo corresponding fields
    const handleSort = (pagination, filters, sorter) => {
        const sortOrder = sorter.order === "ascend" ? "asc" : "desc";

        switch (sorter.field) {
            case "CampusName":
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
            title: "Cơ sở",
            dataIndex: "CampusName",
            key: "CampusName",
            width: "18%",
            sorter: true
        },
        {
            title: "Liên hệ",
            dataIndex: "Contact",
            key: "Contact"
        },
        {
            title: "Thời gian làm việc",
            dataIndex: "Hours",
            key: "Hours"
        },
        {
            title: "Trạng thái",
            key: "State",
            dataIndex: "State",
            align: "center"
        },
        {
            title: "Hành động",
            key: "action",
            dataIndex: "action",
            align: "center"
        }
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

    if (!universityCampuses?.result?.length) return <Empty resourceName="cơ sở" />

    const data = universityCampuses?.result?.map((campus, index) => {
        const dataIndex = (page - 1) * limit + index + 1;
        const isValid = isValidImages[index];
        const avatarSrc = isValid ? campus.image : imgDefaultCampus;

        return {
            key: campus.id,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            CampusName: (
                <>
                    <Avatar.Group>
                        <Avatar
                            className="shape-avatar-product"
                            shape="square"
                            src={avatarSrc}
                        />
                        <div className="avatar-info">
                            <Title className="title-product-name" level={5}>{campus.campusName}</Title>
                            <p className="p-column-table">{campus.universityName} tại {campus.areaName}</p>
                        </div>
                    </Avatar.Group>
                </>
            ),
            Hours: (
                <>
                    <StackedTime>
                        <span>
                            Mở cửa:{" "}
                            <StackedTimeFrameAbove>
                                {formattedHours(campus.openingHours)}
                            </StackedTimeFrameAbove>
                        </span>
                        <span>
                            Đóng cửa:{" "}
                            <StackedTimeFrameBelow>
                                {formattedHours(campus.closingHours)}
                            </StackedTimeFrameBelow>
                        </span>
                    </StackedTime>
                </>
            ),
            Contact: (
                <>
                    <Stacked>
                        {campus.email === null && campus.phone === null ? (
                            <span style={{ fontSize: 14 }}>Chưa cập nhật</span>
                        ) : (
                            <>
                                <span>{campus.email !== null ? campus.email : "Chưa cập nhật Email"}</span>
                                <span>{campus.phone !== null ? formatPhoneNumber(campus.phone) : "Chưa cập nhật số điện thoại"}</span>
                            </>
                        )}
                    </Stacked>
                </>
            ),
            State: (
                <>
                    <Tag className="status-tag" color={campus.state ? "cyan" : "error"}>
                        {campus.state ? "Hoạt động" : "Không hoạt động"}
                    </Tag>
                </>
            ),
            action: (
                <>
                    <div className="ant-employed-actions">
                        <Link to={`campuses/edit/${campus.id}`} state={{ campus }}>
                            <ButtonAction>
                                <HiPencil />
                            </ButtonAction>
                        </Link>
                        <div>
                            <Modal>
                                <Modal.Open opens="delete">
                                    <ButtonAction>
                                        <HiTrash />
                                    </ButtonAction>
                                </Modal.Open>
                                <Modal.Window name="delete">
                                    <ConfirmDeleteItem
                                        resourceName="cơ sở"
                                        disabled={isDeleting}
                                        onConfirm={() => {
                                            removeCampus(campus.id);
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
        if (columnKey.target.tagName === "BUTTON" || columnKey.target.tagName === "svg" || columnKey.target.tagName === "path") {
            return; // Không thực hiện chuyển hướng
        }

        navigate(`campuses/${record.key}`);
    };

    return (
        <>
            <Spin spinning={isLoading}>
                <TableItem
                    columns={columns}
                    dataSource={data}
                    handleSort={handleSort}
                    limit={limit}
                    label="Cơ sở / Trang"
                    page={page}
                    elements={universityCampuses?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                    handleRowClick={handleRowClick}
                />
            </Spin>
        </>
    );
};

export default UniversityCampus;

