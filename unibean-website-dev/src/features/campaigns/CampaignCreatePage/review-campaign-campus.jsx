import { Avatar, Card, Empty, Table, Typography } from "antd";
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import imgDefaultCampus from "../../../assets/images/campus.png";
import { NextPrevContext } from "../../../context/NextPrevContext";
import { useCreateCampaignCampus } from "./useCreateCampaignCampus";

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

function ReviewCampaignCampus() {
    const { Title } = Typography;
    const { newCampaign } = useContext(NextPrevContext);
    const { campaignCampuses } = useCreateCampaignCampus();
    const [campaignCampusOptions, setCampaignCampusOptions] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);

    useEffect(() => {
        getCampusSelectBox();
    }, [campaignCampuses]);

    useEffect(() => {
        if (newCampaign?.campaignCampuses !== undefined) {
            const selectedCampusIds = newCampaign?.campaignCampuses?.map((option) => option.campusId);
            setSelectedItems(selectedCampusIds);
        }
    }, []);

    const getCampusSelectBox = () => {
        const filteredCampaignCampuses = campaignCampuses?.filter(c => c.state);
        if (filteredCampaignCampuses?.length > 0) {
            setCampaignCampusOptions(filteredCampaignCampuses?.map(c =>
            ({
                value: c.id, label: c.campusName, image: c.image,
                university: c.universityName, area: c.areaName, address: c.address
            })));
        }
    };

    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center"
        },
        {
            title: "Tên cơ sở",
            dataIndex: "CampusName",
            key: "CampusName"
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
        const option = campaignCampusOptions.find((o) => o.value === value);
        const avatarSrc = option?.image !== null ? option?.image : imgDefaultCampus;

        return {
            key: value,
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
                            <Title className="title-product-name" level={5}>{option?.label}</Title>
                            <p className="p-column-table">{option?.university} tại {option?.area}</p>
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
                        Cơ sở
                    </div>
                </Header>               
                <div className="container-table" >
                    <Table
                        className="tbl-msc"
                        pagination={false}
                        columns={columns}
                        dataSource={data}
                        locale={{
                            emptyText: <div className="font-empty">
                                <Empty description="Danh sách cơ sở trống" />
                            </div>
                        }}
                    />
                </div>
            </Card>
        </>
    );
}

export default ReviewCampaignCampus;