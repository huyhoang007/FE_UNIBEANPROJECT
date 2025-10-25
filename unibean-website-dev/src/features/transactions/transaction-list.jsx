import { Spin, Typography } from "antd";
import styled from "styled-components";
import Empty from "../..//ui/Empty";
import greenBean from "../../assets/images/dauxanh.png";
import { TableItem } from "../../ui/custom/Table/TableItem";
import { formatCurrency, formatDateTime } from "../../utils/helpers";
import { useBrandTransaction } from "./useBrandTransaction";

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const StyleGreenWallet = styled.div`
  color: var(--color-green-400);
  display: inline-block;
  font-weight: bold;
  font-size: 16px;
`;

const StyledImageBean = styled.img`
  width: 25px;
  height: 25px;
`;

function TransactionList() {
    const { Title } = Typography;
    const {
        isLoading,
        transactionBrand,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort
    } = useBrandTransaction();

    //Hàm xử lí việc sort store theo corresponding fields
    const handleSort = (pagination, filters, sorter) => {
        const sortOrder = sorter.order === "ascend" ? "asc" : "desc";

        switch (sorter.field) {
            case "Name":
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
            title: "Tên giao dịch",
            dataIndex: "Name",
            key: "Name",
            width: "18%",
            sorter: true
        },
        {
            title: "Loại giao dịch",
            dataIndex: "Type",
            key: "Type"
        },
        {
            title: "Số lượng",
            key: "Amount",
            dataIndex: "Amount",
            align: "center"
        },
        {
            title: "Tỉ lệ chuyển đổi",
            key: "Rate",
            dataIndex: "Rate",
            align: "center"
        },
        {
            title: "Ngày giao dịch",
            dataIndex: "DateCreated",
            key: "DateCreated",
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
    if (!transactionBrand?.result?.length) return <Empty resourceName="giao dịch" />

    const data = transactionBrand?.result?.map((transaction, index) => {
        const dataIndex = (page - 1) * limit + index + 1;

        return {
            key: transaction.id,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            Name: (
                <>
                    <div className="avatar-info">
                        <Title className="title-transaction-name" level={5}>{transaction.name}</Title>
                    </div>
                </>
            ),
            Type: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{transaction.typeName}</span>
                    </div>
                </>
            ),
            Amount: (
                <>
                    <Stacked>
                        <StyleGreenWallet>
                            {formatCurrency(transaction.amount)}{" "}
                            <StyledImageBean src={greenBean} alt="dau xanh" />
                        </StyleGreenWallet>
                    </Stacked>
                </>
            ),
            Rate: (
                <>
                    <Stacked>{transaction.rate}</Stacked>
                </>
            ),
            DateCreated: (
                <>
                    <div className="ant-employed-table-align">
                        <span>{formatDateTime(transaction.dateCreated)}</span>
                    </div>
                </>
            )
        }
    });

    return (
        <>
            <Spin spinning={isLoading}>
                <TableItem
                    columns={columns}
                    dataSource={data}
                    handleSort={handleSort}
                    limit={limit}
                    label="Giao dịch / Trang"
                    page={page}
                    elements={transactionBrand?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                />
            </Spin>
        </>
    );
};

export default TransactionList;

