import { Avatar, Spin, Tag, Typography } from "antd";
import styled from "styled-components";
import imgDefaultStore from "../../../../assets/images/store.png";
import Empty from "../../../../ui/Empty";
import { TableItem } from "../../../../ui/custom/Table/TableItem";
import { formatPhoneNumber, formattedHours, useImageValidity } from "../../../../utils/helpers";
import { useCampaignStore } from "../useCampaignStore";

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-size: 1.4rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500); 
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

function CampaignStore() {
    const { Title } = Typography;
    const {
        isLoading,
        campaignStores,
        page,
        limit,
        handlePageChange,
        handleLimitChange,
        setSort,
    } = useCampaignStore();

    const storeImages = campaignStores?.result?.map(store => store.avatar);
    const isValidImages = useImageValidity(campaignStores?.result, storeImages);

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

    // table code start
    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center"
        },
        {
            title: "Cửa hàng",
            dataIndex: "StoreName",
            key: "StoreName",
            width: "18%",
            sorter: true
        },
        {
            title: "Thời gian làm việc",
            dataIndex: "Hours",
            key: "Hours"
        },
        {
            title: "Liên hệ",
            dataIndex: "Contact",
            key: "Contact"
        },
        {
            title: "Địa chỉ",
            key: "Address",
            dataIndex: "Address"
        },
        {
            title: "Trạng thái",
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

    if (!campaignStores?.result?.length) return <Empty resourceName="cửa hàng" />

    const data = campaignStores?.result?.map((campaignStore, index) => {
        const dataIndex = (page - 1) * limit + index + 1;
        const isValid = isValidImages[index];
        const avatarSrc = isValid ? campaignStore.avatar : imgDefaultStore;

        return {
            key: index,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            StoreName: (
                <>
                    <Avatar.Group>
                        <Avatar
                            className="shape-avatar-product"
                            shape="square"
                            src={avatarSrc}
                        />
                        <div className="avatar-info">
                            <Title className="title-product-name" level={5}>{campaignStore.storeName}</Title>
                            <p className="p-column-table">Thương hiệu {campaignStore.brandName}</p>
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
                                {formattedHours(campaignStore.openingHours)}
                            </StackedTimeFrameAbove>
                        </span>
                        <span>
                            Đóng cửa:{" "}
                            <StackedTimeFrameBelow>
                                {formattedHours(campaignStore.closingHours)}
                            </StackedTimeFrameBelow>
                        </span>
                    </StackedTime>
                </>
            ),
            Contact: (
                <>
                    <Stacked>
                        {
                            campaignStore.email === null && campaignStore.phone === null ? (
                                <>
                                    <span className="style-p-contact">Chưa cập nhật</span>
                                </>
                            ) : (
                                <>
                                    <span>{campaignStore.email !== null
                                        ? campaignStore.email
                                        : "Chưa cập nhật Email"}
                                    </span>
                                    <span>{campaignStore.phone !== null
                                        ? formatPhoneNumber(campaignStore.phone)
                                        : "Chưa cập nhật số điện thoại"}
                                    </span>
                                </>
                            )
                        }
                    </Stacked>
                </>
            ),
            Address: (
                <>
                    <div className="campaign-item-address">
                        {campaignStore.address}
                    </div>
                </>
            ),
            State: (
                <>
                    <Tag className="status-tag" color={campaignStore.state ? "cyan" : "error"}>
                        {campaignStore.state ? "Hoạt động" : "Không hoạt động"}
                    </Tag>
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
                    label="Cửa hàng / Trang"
                    page={page}
                    elements={campaignStores?.totalCount}
                    setPage={handlePageChange}
                    setLimit={handleLimitChange}
                />
            </Spin>
        </>
    );
};

export default CampaignStore;

