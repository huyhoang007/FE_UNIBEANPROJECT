import { Avatar, Card, Empty, Select, Spin, Table, Tag, Typography } from "antd";
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import imgDefaultMajor from "../../../assets/images/majority.png";
import { NextPrevContext } from "../../../context/NextPrevContext";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import "./scss/create-campaign-major.scss";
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

function CreateCampaignMajor({ selectMajor, disabled }) {
    const { Title } = Typography;
    const { newCampaign } = useContext(NextPrevContext);
    const { isLoading, campaignMajors } = useCreateCampaignMajor();
    const [campaignMajorOptions, setCampaignMajorOptions] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [majors, setMajors] = useState([]);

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
            setMajors(newCampaign?.campaignMajors);
        }
        else {
            if (campaignMajorOptions) {
                setSelectedItems(campaignMajorOptions.map(option => option.value));
                setMajors(campaignMajorOptions.map((option) => ({
                    majorId: option.value,
                    description: '',
                    state: true
                })));
            }
        }
    }, [selectMajor, campaignMajorOptions]);

    useEffect(() => {
        if (majors) {
            selectMajor(majors);
        }
    }, [majors]);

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
        },
        {
            title: 'Hành động',
            key: 'action',
            align: 'center',
            render: (_, record) => (
                <ButtonCustom
                    onClick={() => handleDelete(record)}
                    disabled={disabled}>
                    Xóa
                </ButtonCustom>
            ),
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

    const handleSelectMajor = (value) => {
        setSelectedItems(value);

        const updatedItems = value.map((option) => ({
            majorId: option,
            description: '',
            state: true
        }));

        setMajors((prevSelectedItems) => {
            const existingIds = prevSelectedItems.map((item) => item.majorId);
            const uniqueItems = updatedItems.filter((item) => !existingIds.includes(item.majorId));
            return [...prevSelectedItems, ...uniqueItems];
        });
    };

    const filteredOptions = campaignMajorOptions.filter((o) => !selectedItems?.includes(o.value));

    const handleDelete = (record) => {
        const updatedItems = selectedItems?.filter((item) => item !== record.key);
        const updatedItemMajors = majors?.filter((item) => item.majorId !== record.key);
        setSelectedItems(updatedItems);
        setMajors(updatedItemMajors);
    };

    return (
        <>
            <Card>
                <Header>
                    <div>
                        Chọn chuyên ngành
                    </div>
                </Header>
                <div>
                    <Select
                        mode="multiple"
                        placeholder="Chọn chuyên ngành..."
                        onChange={handleSelectMajor}
                        className="select-campaign-major"
                        style={{
                            width: '100%'
                        }}
                        showSearch={false}
                        value={selectedItems}
                        //Tạo ra các phần tử JSX tương ứng với từng mục đã chọn. 
                        //Thay thế việc hiển thị giá trị bằng các phần tử JSX đã định dạng trong <Select>
                        tagRender={(props) => {
                            const option = campaignMajorOptions.find((option) => option.value === props.value);
                            if (!option) return null;

                            return (
                                <Tag className="tag-select-items">
                                    <div className="div-option-major">
                                        <img src={option.image !== null ? option.image : imgDefaultMajor}
                                            alt="major" width={40} height={40} />
                                        <label className="label-option-update">{option.label}</label>
                                    </div>
                                </Tag>

                            );
                        }}
                        maxTagCount={5} // Giới hạn số lượng phần tử đã chọn hiển thị
                        notFoundContent={
                            <div className="font-empty">
                                <Empty description="Đã hết chuyên ngành để chọn" />
                            </div>
                        }
                        disabled={disabled}
                    >
                        {filteredOptions?.map((item) => (
                            <Select.Option key={item.value} value={item.value} label={item.label}>
                                <div className="div-option-major">
                                    <img src={item.image !== null ? item.image : imgDefaultMajor}
                                        alt="major" width={40} height={40} />
                                    <label className="label-option-update">{item.label}</label>
                                </div>
                            </Select.Option>
                        ))}
                    </Select>
                </div>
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

export default CreateCampaignMajor;