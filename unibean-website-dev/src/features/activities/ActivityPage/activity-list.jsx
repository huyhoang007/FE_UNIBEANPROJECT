import { Spin, Tag, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import redBean from "../../../assets/images/daudo.png";
import greenBean from "../../../assets/images/dauxanh.png";
import Empty from "../../../ui/Empty";
import { TableItem } from "../../../ui/custom/Table/TableItem";
import { formatDateTime } from "../../../utils/helpers";
import { useActivity } from "./useActivity";

const StackedTime = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-weight: 500;
`;

const TotalIncome = styled.span`
  color: #2ecc71;
  margin-left: 1.3rem;
  font-weight: 600;
`;

const TotalSpending = styled.span`
  color: red;
  margin-left: 1.3rem;
  font-weight: 600;
`;

function ActivityList() {
    const { Title } = Typography;

    const {
        isLoading,
        activities,
        page,
        limit,
        handlePageChange,
        handleLimitChange
    } = useActivity();
    const navigate = useNavigate();

    const getStatusTagColor = (stateCurrent) => {
        switch (stateCurrent) {
            case 1:
                return 'blue';
            case 2:
                return 'cyan';
            case 3:
                return 'volcano';
            default:
                return 'default-color';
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
            title: "Sinh viên",
            dataIndex: "StudentName",
            key: "StudentName",
        },
        {
            title: "Voucher",
            dataIndex: "Voucher",
            key: "Voucher",
            align: "center"
        },
        {
            title: "Cửa hàng",
            dataIndex: "StoreName",
            key: "StoreName"
        },
        {
            title: "Số lượng",
            key: "Amount",
            dataIndex: "Amount",
            align: "center"
        },
        {
            title: "Ngày thực hiện",
            key: "DateCreated",
            dataIndex: "DateCreated",
            align: "center"
        },
        {
            title: "Hoạt động",
            key: "Type",
            dataIndex: "Type",
            align: "center"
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
    if (!activities?.result?.length) return <Empty resourceName="hoạt động" />

    const data = activities?.result?.map((activity, index) => {
        const dataIndex = (page - 1) * limit + index + 1;

        return {
            key: activity.id,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            StudentName: (
                <>
                    <div className="avatar-info">
                        <Title level={5}>{activity.studentName}</Title>
                    </div>
                </>
            ),
            StoreName: (
                <>
                    <div>
                        {activity.storeName ? activity.storeName : "Không thực hiện tại cửa hàng"}
                    </div>
                </>
            ),
            Voucher: (
                <>
                    <div className="activity-voucher-row">
                        {activity.voucherName}
                    </div>
                </>
            ),
            DateCreated: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{activity.dateCreated && formatDateTime(activity.dateCreated)}</span>
                    </div>
                </>
            ),
            Type: (
                <>
                    <Tag className="campaign-status-tag" color={getStatusTagColor(activity.typeId)}>
                        {activity.typeName}
                    </Tag>
                </>
            ),
            Amount: (
                <>
                    <StackedTime>
                        <span>
                            {activity.walletTypeId === 1 ? (
                                <TotalIncome>
                                    {activity.amount.toLocaleString("vi-VN")}
                                    <img className="shape-avatar-campaign-bean" src={greenBean} />
                                </TotalIncome>
                            ) : (
                                <TotalSpending>
                                    {activity.amount.toLocaleString("vi-VN")}
                                    <img className="shape-avatar-product-bean" src={redBean} />
                                </TotalSpending>
                            )}
                        </span>
                    </StackedTime>
                </>
            )
        }
    });

    const handleRowClick = (record, columnKey) => {
        if (columnKey.target.tagName === "BUTTON" || columnKey.target.tagName === "svg" || columnKey.target.tagName === "path") {
            return; // Không thực hiện chuyển hướng
        }

        navigate(`/activities/${record.key}`);
    };

    return (
        <>
            <Spin spinning={isLoading}>
                <TableItem
                    columns={columns}
                    dataSource={data}
                    limit={limit}
                    label="Hoạt động / Trang"
                    page={page}
                    elements={activities?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                    handleRowClick={handleRowClick}
                />
            </Spin>
        </>
    );
};

export default ActivityList;

