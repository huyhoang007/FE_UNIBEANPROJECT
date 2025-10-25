import { Avatar, Card, Empty, Spin, Table, Typography } from "antd";
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import imgDefaultMajor from "../../../assets/images/majority.png";
import { NextPrevContext } from "../../../context/NextPrevContext";
import { useCreateCampaignMajor } from "./useCreateCampaignMajor";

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


function ReviewCampaignMajor() {
    const { Title } = Typography;
    const { newCampaign } = useContext(NextPrevContext);
    const { isLoading, campaignMajors } = useCreateCampaignMajor();
    const [campaignMajorOptions, setCampaignMajorOptions] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);

    useEffect(() => {
        getMajorSelectBox();
    }, [campaignMajors]);

    const getMajorSelectBox = () => {
        const filteredCampaignMajors = campaignMajors?.result.filter(c => c.state);
        if (filteredCampaignMajors?.length > 0) {
            setCampaignMajorOptions(filteredCampaignMajors?.map(c =>
                ({ value: c.id, label: c.majorName, image: c.image, description: c.description })));
        }
    }

    useEffect(() => {
        if (newCampaign?.campaignMajors !== undefined) {
            const selectedMajorIds = newCampaign?.campaignMajors?.map((option) => option.majorId);
            setSelectedItems(selectedMajorIds);
        }
        else {
            if (campaignMajorOptions) {
                setSelectedItems(campaignMajorOptions.map(option => option.value));
            }
        }
    }, [campaignMajorOptions]);

    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center"
        },
        {
            title: "Tên chuyên ngành",
            dataIndex: "MajorName",
            key: "MajorName"
        },
        {
            title: "Mô tả",
            dataIndex: "Description",
            key: "Description"
        }
    ];

    const data = selectedItems?.map((value, index) => {
        const dataIndex = index + 1;
        const option = campaignMajorOptions.find((o) => o.value === value);
        const avatarSrc = option?.image !== null ? option?.image : imgDefaultMajor;

        return {
            key: value,
            number: (
                <>
                    <div className="number-header">
                        <span>{dataIndex}</span>
                    </div>
                </>
            ),
            MajorName: (
                <>
                    <Avatar.Group>
                        <Avatar
                            className="shape-avatar-product"
                            shape="square"
                            src={avatarSrc}
                        />
                        <div className="avatar-info">
                            <Title className="title-product-name" level={5}>{option?.label}</Title>
                        </div>
                    </Avatar.Group>{" "}
                </>
            ),
            Description: (
                <>
                    {option?.description ? (
                        <div className="campaign-description-major">
                            {option?.description}
                        </div>
                    ) : (
                        <span>Chưa cập nhật</span>
                    )}
                </>
            ),
        };
    });

    return (
        <>
            <Card>
                <Header>
                    <div>
                        Chuyên ngành
                    </div>
                </Header>
                <div className="container-table" >
                    <Spin spinning={isLoading}>
                        <Table
                            className="tbl-msc"
                            pagination={false}
                            columns={columns}
                            dataSource={data}
                            locale={{
                                emptyText: <div className="font-empty">
                                    <Empty description="Danh sách chuyên ngành trống" />
                                </div>
                            }}
                        />
                    </Spin>
                </div>
            </Card>
        </>
    );
}

export default ReviewCampaignMajor;