import { Spin, Tag, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import redBean from "../../../../assets/images/daudo.png";
import Empty from "../../../../ui/Empty";
import { TableItem } from "../../../../ui/custom/Table/TableItem";
import { formatDateTime } from "../../../../utils/helpers";
import { useOrder } from "../useOrder";
import "./order-list.scss";

function OrderList() {
    const { Title } = Typography;
    const {
        isLoading,
        orders,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort
    } = useOrder();
    const navigate = useNavigate();

    //Hàm xử lí việc sort store theo corresponding fields
    const handleSort = (pagination, filters, sorter) => {
        const sortOrder = sorter.order === "ascend" ? "asc" : "desc";

        switch (sorter.field) {
            case "Amount":
                setSort(`${sorter.field},${sortOrder}`);
                break;
            case "DateCreated":
                setSort(`${sorter.field},${sortOrder}`);
                break;
            default:
                // Xử lý các trường hợp khác
                break;
        }
    };
    const getStatusTagColor = (stateCurrent) => {
        switch (stateCurrent) {
            case "Đặt hàng thành công":
                return 'orange';
            case "Xác nhận đơn hàng":
                return 'purple';
            case "Chuẩn bị đơn hàng":
                return 'volcano';
            case "Hàng đã tới trạm":
                return 'blue';
            case "Đã nhận hàng":
                return 'cyan';
            case "Đã hủy":
                return 'red';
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
            width: "18%"
        },
        {
            title: "Thời Gian Đặt Hàng",
            dataIndex: "DateCreated",
            key: "DateCreated",
            align: "center",
            sorter: true
        },
        {
            title: "Trạm nhận hàng",
            dataIndex: "stationName",
            key: "stationName",
            align: "center"
        },
        {
            title: "Tổng Tiền",
            dataIndex: "Amount",
            key: "Amount",
            align: "center",
            sorter: true
        },
        {
            title: "Tình Trạng",
            key: "StateCurrent",
            dataIndex: "StateCurrent",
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
    if (!orders?.result?.length) return <Empty resourceName="đơn hàng" />;

    const data = orders?.result?.map((order, index) => {
        const dataIndex = (page - 1) * limit + index + 1;

        return {
            key: order.id,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            StudentName: (
                <>
                    <div>
                        <Title level={5}>{order.studentName}</Title>
                        <p className="p-column-table">Mã số sinh viên: {order.studentCode}</p>
                    </div>
                </>
            ),
            DateCreated: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{order.dateCreated && formatDateTime(order.dateCreated)}</span>
                    </div>
                </>
            ),
            stationName: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{order.stationName}</span>
                    </div>
                </>
            ),
            Amount: (
                <>
                    <div className="store-description">
                        <span className="sale-price">
                            {order.amount.toLocaleString("vi-VN")}
                            <img className="shape-avatar-product-bean" src={redBean} />
                        </span>
                    </div>
                </>
            ),
            StateCurrent: (
                <>
                    <Tag className="order-status-tag" color={getStatusTagColor(order.currentStateName)}>
                        {order.currentStateName}
                    </Tag>
                </>
            )
        }
    });

    const handleRowClick = (record) => {
        navigate(`/orders/${record.key}`)
    };

    return (
        <Spin spinning={isLoading}>
            <TableItem
                columns={columns}
                dataSource={data}
                handleSort={handleSort}
                limit={limit}
                label="Đơn hàng / Trang"
                page={page}
                elements={orders?.totalCount}
                setPage={handlePageChange}
                setLimit={handleLimitChange}
                handleRowClick={handleRowClick}
            />
        </Spin>
    );
};

export default OrderList;