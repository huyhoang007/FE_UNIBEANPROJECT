import { Avatar, Card, Empty, Select, Table, Tag, Typography } from "antd";
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import imgDefaultCampus from "../../../assets/images/campus.png";
import { NextPrevContext } from "../../../context/NextPrevContext";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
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

function CreateCampaignCampus({ areaIds, selectCampuses, isLoad }) {
    const { Title } = Typography;
    const { newCampaign } = useContext(NextPrevContext);
    const { campaignCampuses, setAreasFilterValue } = useCreateCampaignCampus();
    const [campaignCampusOptions, setCampaignCampusOptions] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [campuses, setCampuses] = useState([]);

    useEffect(() => {
        if (areaIds) {
            setAreasFilterValue(areaIds);
        }
    }, [areaIds]);

    useEffect(() => {
        if (campuses) {
            selectCampuses(campuses);
        }
    }, [campuses]);

    useEffect(() => {
        getCampusSelectBox();
    }, [campaignCampuses]);

    useEffect(() => {
        if (newCampaign?.campaignCampuses !== undefined) {
            const selectedCampusIds = newCampaign?.campaignCampuses?.map((option) => option.campusId);
            setSelectedItems(selectedCampusIds);
            setCampuses(newCampaign?.campaignCampuses);
        }
    }, [selectCampuses]);

    const getCampusSelectBox = () => {
        const filteredCampaignCampuses = campaignCampuses?.filter(c => c.state);
        if (filteredCampaignCampuses?.length > 0) {
            setCampaignCampusOptions(filteredCampaignCampuses?.map(c =>
            ({
                value: c.id, label: c.campusName, image: c.image,
                university: c.universityName, area: c.areaName, address: c.address
            })));
        }
        else {
            setCampaignCampusOptions([]);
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
            key: "Address",
            align: "center"
        },
        {
            title: 'Hành động',
            key: 'action',
            align: 'center',
            render: (_, record) => (
                <ButtonCustom
                    onClick={() => handleDelete(record)}
                    disabled={isLoad}>
                    Xóa
                </ButtonCustom>
            ),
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
                        <div className="campaign-description-major">
                            {option?.address}
                        </div>
                    ) : (
                        <span>Chưa cập nhật</span>
                    )}
                </>
            )
        };
    });

    const handleSelectCampus = (value) => {
        setSelectedItems(value);

        const updatedItems = value.map((option) => ({
            campusId: option,
            description: '',
            state: true
        }));

        setCampuses((prevSelectedItems) => {
            const existingIds = prevSelectedItems.map((item) => item.campusId);
            const uniqueItems = updatedItems.filter((item) => !existingIds.includes(item.campusId));
            return [...prevSelectedItems, ...uniqueItems];
        });
    };

    const filteredOptions = campaignCampusOptions.filter((o) => !selectedItems.includes(o.value));

    const handleDelete = (record) => {
        const updatedItems = selectedItems.filter((item) => item !== record.key);
        const updatedItemCampuses = campuses?.filter((item) => item.campusId !== record.key);
        setSelectedItems(updatedItems);
        setCampuses(updatedItemCampuses);
    };

    return (
        <>
            <Card>
                <Header>
                    <div>
                        Chọn cơ sở
                    </div>
                </Header>
                <div>
                    <Select
                        mode="multiple"
                        placeholder="Chọn cơ sở..."
                        onChange={handleSelectCampus}
                        className="select-campaign-major"
                        style={{
                            width: '100%'
                        }}
                        showSearch={false}
                        value={selectedItems}
                        //Tạo ra các phần tử JSX tương ứng với từng mục đã chọn. 
                        //Thay thế việc hiển thị giá trị bằng các phần tử JSX đã định dạng trong <Select>
                        tagRender={(props) => {
                            const option = campaignCampusOptions.find((option) => option.value === props.value);
                            if (!option) return null;

                            return (
                                <Tag className="tag-select-items">
                                    <div className="div-option-major">
                                        <img src={option.image !== null ? option.image : imgDefaultCampus}
                                            alt="campus" width={40} height={40} />
                                        <label className="label-option-update">{option.label}</label>
                                    </div>
                                </Tag>

                            );
                        }}
                        maxTagCount={5} // Giới hạn số lượng phần tử đã chọn hiển thị
                        notFoundContent={
                            <div className="font-empty">
                                <Empty description="Đã hết cơ sở để chọn" />
                            </div>
                        }
                        disabled={isLoad}
                    >
                        {filteredOptions?.map((item) => (
                            <Select.Option key={item.value} value={item.value} label={item.label}>
                                <div className="select-campaign-container">
                                    <div className="div-option-major">
                                        <img src={item.image !== null ? item.image : imgDefaultCampus}
                                            alt="campus" width={40} height={40} />
                                        <label className="label-option-update">{item.label}</label>
                                    </div>
                                    <div>
                                        Khu vực: {item.area}
                                    </div>
                                </div>
                            </Select.Option>
                        ))}

                    </Select>
                </div>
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

export default CreateCampaignCampus;