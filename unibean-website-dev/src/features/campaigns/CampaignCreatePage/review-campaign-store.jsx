import { Avatar, Card, Empty, Spin, Table, Typography } from "antd";
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import imgDefaultStore from "../../../assets/images/store.png";
import { NextPrevContext } from "../../../context/NextPrevContext";
import { useCreateCampaignStore } from "./useCreateCampaignStore";

const Header = styled.header`
  color: var(--color-green-600);
  font-size: 1.7rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    font-weight: 600;
    font-size: 1.7rem;
    margin-bottom: 10px;
  }
`;

function ReviewCampaignStore() {
    const { Title } = Typography;
    const { newCampaign } = useContext(NextPrevContext);
    const { isLoading, campaignStores } = useCreateCampaignStore();
    const [campaignStoreOptions, setCampaignStoreOptions] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);

    useEffect(() => {
        getStoreSelectBox();
    }, [campaignStores]);

    const getStoreSelectBox = () => {
        const filteredCampaignStores = campaignStores?.filter(c => c.state);
        if (filteredCampaignStores?.length > 0) {
            setCampaignStoreOptions(filteredCampaignStores?.map(c =>
            ({
                value: c.id, label: c.storeName, image: c.avatar, brand: c.brandName,
                area: c.areaName, areaId: c.areaId, address: c.address
            })));
        }
    };

    useEffect(() => {
        if (newCampaign?.campaignStores !== undefined) {
            const selectedStoreIds = newCampaign?.campaignStores?.map((option) => option.storeId);
            setSelectedItems(selectedStoreIds);
        }
        else {
            if (campaignStoreOptions) {
                setSelectedItems(campaignStoreOptions.map(option => option.value));
            }
        }
    }, [campaignStoreOptions]);

    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center"
        },
        {
            title: "Tên cửa hàng",
            dataIndex: "StoreName",
            key: "StoreName"
        },
        {
            title: "Địa chỉ",
            dataIndex: "Address",
            key: "Address"
        },
        {
            title: "Khu vực",
            dataIndex: "Area",
            key: "Area"
        }
    ];

    const data = selectedItems.map((value, index) => {
        const dataIndex = index + 1;
        const option = campaignStoreOptions.find((o) => o.value === value);
        const avatarSrc = option?.image !== null ? option?.image : imgDefaultStore;

        return {
            key: value,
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
                            <Title className="title-product-name" level={5}>{option?.label}</Title>
                            <p className="p-column-table">Thương hiệu {option?.brand}</p>
                        </div>
                    </Avatar.Group>{" "}
                </>
            ),
            Address: (
                <>
                    {option?.address ? (
                        <div className="campaign-review-major">
                            {option?.address}
                        </div>
                    ) : (
                        <span>Chưa cập nhật</span>
                    )}
                </>
            ),
            Area: (
                <>
                    <div className="campaign-description-major">
                        {option?.area}
                    </div>
                </>
            )
        };
    });

    return (
        <>
            <Card>
                <Header>
                    <div>
                        Cửa hàng
                    </div>
                </Header>
                <div className="container-table">
                    <Spin spinning={isLoading}>
                        <Table
                            className="tbl-msc"
                            pagination={false}
                            columns={columns}
                            dataSource={data}
                            locale={{
                                emptyText: <div className="font-empty">
                                    <Empty description="Danh sách cửa hàng trống" />
                                </div>
                            }}
                        />
                    </Spin>
                </div>
            </Card>
        </>
    );
}

export default ReviewCampaignStore;