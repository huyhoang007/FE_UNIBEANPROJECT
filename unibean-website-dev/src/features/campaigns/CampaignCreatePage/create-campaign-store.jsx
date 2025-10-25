import { Avatar, Card, Empty, Select, Spin, Table, Tag, Typography } from "antd";
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import imgDefaultStore from "../../../assets/images/store.png";
import { NextPrevContext } from "../../../context/NextPrevContext";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import CreateCampaignCampus from "./create-campaign-campus";
import "./scss/create-campaign-store.scss";
import { useCreateCampaignCampus } from "./useCreateCampaignCampus";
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

function CreateCampaignStore({ selectStore, selectCampus, disabled }) {
    const { Title } = Typography;
    const { newCampaign } = useContext(NextPrevContext);
    const { isLoading, campaignStores } = useCreateCampaignStore();
    const { areasFilterValue, setAreasFilterValue } = useCreateCampaignCampus();
    const [campaignStoreOptions, setCampaignStoreOptions] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [stores, setStores] = useState([]);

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
            setStores(newCampaign?.campaignStores);
        }
        else {
            if (campaignStoreOptions) {
                setSelectedItems(campaignStoreOptions.map(option => option.value));
                setStores(campaignStoreOptions.map((option) => ({
                    storeId: option.value,
                    description: '',
                    state: true
                })));
            }
        }
    }, [selectStore, campaignStoreOptions]);

    useEffect(() => {
        if (stores) {
            selectStore(stores);
        }
    }, [stores]);

    useEffect(() => {
        const areas = selectedItems.map((store) => {
            const option = campaignStoreOptions.find((option) => option.value === store);
            if (!option) return null;
            return option.areaId;
        });
        // Loại bỏ các giá trị trùng nhau từ mảng areas
        const uniqueAreas = [...new Set(areas)];
        setAreasFilterValue(uniqueAreas);
    }, [selectedItems]);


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
                    disabled={disabled}>
                    Xóa
                </ButtonCustom>
            ),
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
                            <p className="p-column-table">Thương hiệu {option?.brand} tại {option?.area}</p>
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

    const handleSelectStore = (value) => {
        setSelectedItems(value);

        const updatedItems = value.map((option) => ({
            storeId: option,
            description: '',
            state: true
        }));

        setStores((prevSelectedItems) => {
            const existingIds = prevSelectedItems.map((item) => item.storeId);
            const uniqueItems = updatedItems.filter((item) => !existingIds.includes(item.storeId));
            return [...prevSelectedItems, ...uniqueItems];
        });
    };

    const filteredOptions = campaignStoreOptions.filter((o) => !selectedItems.includes(o.value));

    const handleDelete = (record) => {
        const updatedItems = selectedItems.filter((item) => item !== record.key);
        const updatedItemStores = stores?.filter((item) => item.storeId !== record.key);
        setSelectedItems(updatedItems);
        setStores(updatedItemStores);
    };

    return (
        <>
            <Card>
                <Header>
                    <div>
                        Chọn cửa hàng
                    </div>
                </Header>
                <div>
                    <Select
                        mode="multiple"
                        placeholder="Chọn cửa hàng..."
                        onChange={handleSelectStore}
                        className="select-campaign-major"
                        style={{
                            width: '100%'
                        }}
                        showSearch={false}
                        value={selectedItems}
                        //Tạo ra các phần tử JSX tương ứng với từng mục đã chọn. 
                        //Thay thế việc hiển thị giá trị bằng các phần tử JSX đã định dạng trong <Select>
                        tagRender={(props) => {
                            const option = campaignStoreOptions.find((option) => option.value === props.value);
                            if (!option) return null;

                            return (
                                <Tag className="tag-select-items">
                                    <div className="div-option-major">
                                        <img src={option.image !== null ? option.image : imgDefaultStore}
                                            alt="store" width={40} height={40} />
                                        <label className="label-option-update">{option.label}</label>
                                    </div>
                                </Tag>

                            );
                        }}
                        maxTagCount={5} // Giới hạn số lượng phần tử đã chọn hiển thị
                        notFoundContent={
                            <div className="font-empty">
                                <Empty description="Đã hết cửa hàng để chọn" />
                            </div>
                        }
                        disabled={disabled}
                    >
                        {filteredOptions?.map((item) => (
                            <Select.Option key={item.value} value={item.value} label={item.label}>
                                <div className="select-campaign-container">
                                    <div className="div-option-major">
                                        <img src={item.image !== null ? item.image : imgDefaultStore}
                                            alt="store" width={40} height={40} />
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
            {areasFilterValue.length > 0 &&
                (<CreateCampaignCampus
                    areaIds={areasFilterValue}
                    selectCampuses={selectCampus}
                    isLoad={disabled} />)}
        </>
    );
}

export default CreateCampaignStore;