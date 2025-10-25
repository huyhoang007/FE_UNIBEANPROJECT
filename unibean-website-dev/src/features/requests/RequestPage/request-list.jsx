import { Spin, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import greenBean from "../../../assets/images/dauxanh.png";
import Empty from "../../../ui/Empty";
import { TableItem } from "../../../ui/custom/Table/TableItem";
import { formatDateTime } from "../../../utils/helpers";
import { useRequest } from "./useRequest";

function RequestList() {
    const { Title } = Typography;

    const {
        isLoading,
        requests,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort
    } = useRequest();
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

    // table code start
    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center"
        },
        {
            title: "Quản trị viên",
            dataIndex: "AdminName",
            key: "AdminName",
            align: "center",
            width: "18%"
        },
        {
            title: "Thương hiệu",
            dataIndex: "BrandName",
            key: "BrandName",
            align: "center"
        },
        {
            title: "Số tiền",
            dataIndex: "Amount",
            key: "Amount",
            align: "center",
            sorter: true
        },
        {
            title: "Ngày tạo",
            key: "DateCreated",
            dataIndex: "DateCreated",
            align: "center",
            sorter: true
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
    if (!requests?.result?.length) return <Empty resourceName="yêu cầu" />

    const data = requests?.result?.map((request, index) => {
        const dataIndex = (page - 1) * limit + index + 1;

        return {
            key: request.id,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            AdminName: (
                <>
                    <div>
                        <Title level={5}>{request.adminName}</Title>
                    </div>
                </>
            ),
            BrandName: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{request.brandName}</span>
                    </div>
                </>
            ),
            Amount: (
                <>
                    <div className="store-description">
                        <span className="sale-price-green">
                            {request.amount.toLocaleString('vi-VN')} <img className="shape-avatar-product-bean" src={greenBean}></img>
                        </span>
                    </div>
                </>
            ),
            DateCreated: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{request.dateCreated && formatDateTime(request.dateCreated)}</span>
                    </div>
                </>
            )
        }
    });

    const handleRowClick = (record) => {
        navigate(`/requests/${record.key}`)
    };

    return (
        <>
            <Spin spinning={isLoading}>
                <TableItem
                    columns={columns}
                    dataSource={data}
                    handleSort={handleSort}
                    limit={limit}
                    label="Yêu cầu / Trang"
                    page={page}
                    elements={requests?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                    handleRowClick={handleRowClick}
                />
            </Spin>
        </>
    );
};

export default RequestList;

