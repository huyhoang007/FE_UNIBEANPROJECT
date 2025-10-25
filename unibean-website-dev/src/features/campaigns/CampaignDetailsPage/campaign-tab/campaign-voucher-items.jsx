import { Avatar, Spin, Tag, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import imgDefaultVoucher from "../../../../assets/images/coupon.png";
import greenBean from "../../../../assets/images/dauxanh.png";
import storageService from "../../../../services/storageService";
import Empty from "../../../../ui/Empty";
import { TableItem } from "../../../../ui/custom/Table/TableItem";
import { formatDate, formatDateTime, useImageValidity } from "../../../../utils/helpers";
import { useCampaignVoucherItem } from "../useCampaignVoucherItem";
import "./scss/campaign-voucher-item.scss";

const StackedTime = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-weight: 500;
`;

const StackedTimeLayout = styled.span`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

const StackedTimeDate = styled.span`
  display: flex;
  flex-direction: column;
  font-weight: 500;
  gap: 0.2rem;
  margin-left: 17%;
`;

const TotalIncome = styled.span`
  color: #2ecc71;
  margin-left: 0.3rem;
  font-weight: 600;
`;

function CampaignVoucherItems() {
    const { Title } = Typography;
    const {
        isLoading,
        campaignVoucherItems,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort,
    } = useCampaignVoucherItem();
    const navigate = useNavigate();
    const role = storageService.getRoleLogin();

    const voucherImages = campaignVoucherItems?.result?.map(item => item.voucherImage);
    const isValidImages = useImageValidity(campaignVoucherItems?.result, voucherImages);

    //Hàm xử lí việc sort store theo corresponding fields
    const handleSort = (pagination, filters, sorter) => {
        const sortOrder = sorter.order === "ascend" ? "asc" : "desc";

        switch (sorter.field) {
            case "StoreName":
                setSort(`${sorter.field},${sortOrder}`);
                break;
            default:
                // Xử lý các trường hợp khác
                break;
        }
    };

    const getStatusTagColor = (bought, used) => {
        if (bought === false && used === false) {
            return 'volcano';
        }
        else if (bought === true && used === false) {
            return 'blue';
        }
        else if (bought === true && used === true) {
            return 'cyan';
        }
    };

    const getStatusName = (bought, used) => {
        if (bought === false && used === false) {
            return 'Chưa mua';
        }
        else if (bought === true && used === false) {
            return 'Đã mua';
        }
        else if (bought === true && used === true) {
            return 'Đã sử dụng';
        }
    };

    // table code start
    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center",
        },
        {
            title: "Ưu đãi",
            dataIndex: "VoucherName",
            key: "VoucherName"
        },
        {
            title: "Sinh viên",
            dataIndex: "Person",
            key: "Person"
        },
        {
            title: "Chi phí",
            dataIndex: "Price",
            key: "Price"
        },
        {
            title: "Hạn sử dụng",
            key: "Valid",
            dataIndex: "Valid"
        },
        {
            title: "Hoạt động",
            key: "State",
            dataIndex: "State",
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

    if (!campaignVoucherItems?.result?.length) return <Empty resourceName="ưu đãi" />

    const data = campaignVoucherItems?.result?.map((item, index) => {
        const dataIndex = (page - 1) * limit + index + 1;
        const isValid = isValidImages[index];
        const avatarSrc = isValid ? item.voucherImage : imgDefaultVoucher;

        return {
            key: item.id,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            VoucherName: (
                <>
                    <Avatar.Group>
                        <Avatar
                            className="shape-avatar-product"
                            shape="square"
                            src={avatarSrc}
                        />
                        <div className="avatar-info">
                            <Title className="title-item-name" level={5}>{item.voucherName}</Title>
                            <p className="p-item-table">Code: {item.voucherCode}</p>
                        </div>
                    </Avatar.Group>
                </>
            ),
            Person: (
                <>
                    <div className="title-item-student-name">
                        {item.studentName !== null ? item.studentName : "Chưa có sinh viên"}
                    </div>
                </>
            ),
            Price: (
                <>
                    <StackedTime>
                        <span>
                            Giá tiền:
                            <TotalIncome>
                                {item.price.toLocaleString("vi-VN")}
                                <img className="shape-avatar-campaign-bean" src={greenBean} />
                            </TotalIncome>
                        </span>
                        <span>
                            Tỉ lệ chuyển đổi:
                            <TotalIncome>
                                x{item.rate}
                            </TotalIncome>
                        </span>
                    </StackedTime>
                </>
            ),
            Valid: (
                <>
                    <StackedTime>
                        <div>
                            <label>
                                Hiệu lực từ:
                            </label>
                            <span className="span-valid"> {formatDate(item.validOn)}</span>
                        </div>
                        <div>
                            <label>
                                Hết hạn:
                            </label>
                            <span className="span-valid"> {formatDate(item.expireOn)} </span>
                        </div>
                    </StackedTime>
                </>
            ),
            Date: (
                <>
                    <StackedTimeLayout>
                        <StackedTimeDate>
                            <div>
                                <label>
                                    Ngày tạo:
                                </label>
                                <span className="span-valid"> {item.dateCreated && formatDateTime(item.dateCreated)}</span>
                            </div>
                            <div>
                                <label>
                                    Thêm vào chiến dịch:
                                </label>
                                <span className="span-valid"> {item.dateLocked && formatDateTime(item.dateLocked)}</span>
                            </div>
                        </StackedTimeDate>
                        <StackedTimeDate>
                            {
                                item.dateBought !== null && (
                                    <div>
                                        <label>
                                            Ngày mua:
                                        </label>
                                        <span className="span-valid"> {item.dateBought && formatDateTime(item.dateBought)}</span>
                                    </div>
                                )
                            }
                            {
                                item.dateUsed !== null && (
                                    <div>
                                        <label>
                                            Ngày sử dụng:
                                        </label>
                                        <span className="span-valid"> {item.dateUsed && formatDateTime(item.dateUsed)}</span>
                                    </div>
                                )
                            }
                        </StackedTimeDate>
                    </StackedTimeLayout>

                </>
            ),
            State: (
                <>
                    <Tag className="campaign-status-tag" color={getStatusTagColor(item.isBought, item.isUsed)}>
                        {getStatusName(item.isBought, item.isUsed)}
                    </Tag>
                </>
            )
        }
    });

    const handleRowClick = (record, columnKey) => {
        navigate(`voucher-items/${record.key}`);
    };

    return (
        <>
            <Spin spinning={isLoading}>
                <TableItem
                    columns={columns}
                    dataSource={data}
                    handleSort={handleSort}
                    limit={limit}
                    label="Ưu đãi / Trang"
                    page={page}
                    elements={campaignVoucherItems?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                    handleRowClick={role === "Admin" && handleRowClick}
                    expandable={{
                        expandedRowRender: (record) => (
                            <>
                                {record.Date}
                            </>
                        )
                    }}
                />
            </Spin>
        </>
    );
};

export default CampaignVoucherItems;

