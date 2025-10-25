import { Avatar, Card, Empty, Input, Select, Table, Tag, Typography } from "antd";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import styled from "styled-components";
import imgDefaultVoucher from "../../../assets/images/coupon.png";
import greenBean from "../../../assets/images/dauxanh.png";
import { NextPrevContext } from "../../../context/NextPrevContext";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import { formatCurrency } from "../../../utils/helpers";
import "./scss/create-campaign-voucher.scss";
import { useCreateCampaignVoucher } from "./useCreateCampaignVoucher";
import { useGetWalletBrand } from "./useGetWalletBrand";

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

const StackedTime = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-weight: 500;
`;

const TotalIncome = styled.span`
  color: #2ecc71;
  margin-left: 1.3rem;
  font-weight: 600;
`;

const TotalCost = styled.span`
  color: #2ecc71;
  margin-left: 0.7rem;
  font-weight: 600;
  font-size: 1.6rem;
`;

const TotalNotEnough = styled.span`
  color: red;
  margin-left: 0.7rem;
  font-weight: 600;
  font-size: 1.6rem;
`;

function CreateCampaignVoucher({ selectVoucher, cost, disabled }) {
    const { Title } = Typography;
    const { newCampaign } = useContext(NextPrevContext);
    const { campaignVouchers } = useCreateCampaignVoucher();
    const { isWaiting, walletBrand } = useGetWalletBrand();
    const [campaignVoucherOptions, setCampaignVoucherOptions] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [vouchers, setVouchers] = useState([]);
    const [editingRecord, setEditingRecord] = useState({});
    const [editingQuantity, setEditingQuantity] = useState(0);
    const [editingKey, setEditingKey] = useState('');
    let total = 0;

    useEffect(() => {
        if (vouchers) {
            total = calculateTotal();
            selectVoucher(vouchers);
            cost(total);
        }
    }, [vouchers]);

    const calculateTotal = () => {
        let sum = 0;
        vouchers.forEach((voucher) => {
            const { voucherId, quantity } = voucher;
            const matchedOption = campaignVoucherOptions.find((option) => option.value === voucherId);
            if (matchedOption) {
                const { price, rate } = matchedOption;
                sum += price * rate * quantity;
            }
        });
        return sum;
    };

    useEffect(() => {
        if (newCampaign?.campaignDetails !== undefined) {
            const selectedVoucherIds = newCampaign?.campaignDetails?.map((option) => option.voucherId);
            setSelectedItems(selectedVoucherIds);
            setVouchers(newCampaign?.campaignDetails);
        }
    }, [selectVoucher]);

    useEffect(() => {
        getVoucherSelectBox();
    }, [campaignVouchers, vouchers]);

    const getVoucherSelectBox = () => {
        const filteredCampaignVouchers = campaignVouchers?.filter(c => c.state);
        if (filteredCampaignVouchers?.length > 0) {
            const checkRemainingItem = filteredCampaignVouchers.filter(v => v.numberOfItemsAvailable > 0);
            if (checkRemainingItem.length > 0) {
                setCampaignVoucherOptions(checkRemainingItem?.map((c) => {
                    if (vouchers) {
                        const existingVoucher = vouchers.find((voucher) => voucher.voucherId === c.id);
                        const quantity = existingVoucher ? existingVoucher.quantity : 1;
                        return {
                            value: c.id,
                            label: c.voucherName,
                            image: c.image,
                            brand: c.brandName,
                            price: c.price,
                            rate: c.rate,
                            numberOfItems: c.numberOfItemsAvailable,
                            quantity: quantity,
                        };
                    }
                }));
            }
        }
    };

    //Hàm này kiểm tra xem một bản ghi có đang được chỉnh sửa không. 
    //Nó so sánh key của bản ghi với editingKey để xác định trạng thái chỉnh sửa
    const isEditing = (record) => record.key === editingKey;

    const columns = [
        {
            title: "STT",
            dataIndex: "number",
            key: "number",
            align: "center"
        },
        {
            title: "Tên voucher",
            dataIndex: "VoucherName",
            key: "VoucherName"
        },
        {
            title: "Tỉ lệ chuyển đổi",
            dataIndex: "Rate",
            key: "Rate",
            align: "center"
        },
        {
            title: "Chi phí",
            dataIndex: "Price",
            key: "Price",
            align: "center"
        },
        {
            title: "Tồn kho",
            dataIndex: "Available",
            key: "Available",
            align: "center"
        },
        {
            title: 'Số lượng',
            dataIndex: 'Quantity',
            key: 'Quantity',
            align: "center",
            render: (_, record) => (
                <>
                    {editingRecord.key === record.key ? (
                        <>
                            <div>
                                <Input
                                    type="number"
                                    value={editingQuantity}
                                    onChange={(e) => setEditingQuantity(parseInt(e.target.value, 10))}
                                    min="1"
                                    max={record.Available.props.children}
                                    className="input-edit-quantity"
                                />
                            </div>
                        </>
                    ) : (
                        <StackedTime>
                            <span>
                                <TotalIncome>{record.Quantity}</TotalIncome>
                            </span>
                        </StackedTime>
                    )}
                </>
            ),
        },
        {
            title: 'Hành động',
            key: 'action',
            align: 'center',
            render: (_, record) => {
                const editable = isEditing(record);
                return editable ? (
                    <>
                        <ButtonCustom className="btn-action-layout" onClick={() => handleSave(record)}>Lưu</ButtonCustom>
                        <ButtonCustom onClick={cancel}>Hủy</ButtonCustom>
                    </>
                ) : (
                    <>
                        <ButtonCustom
                            className="btn-action-layout"
                            onClick={() => edit(record)}
                            disabled={disabled}>
                            Sửa
                        </ButtonCustom >
                        <ButtonCustom
                            onClick={() => handleDelete(record)}
                            disabled={disabled}>
                            Xóa
                        </ButtonCustom>
                    </>
                )
            }
        }
    ];

    //Hàm này được gọi khi người dùng muốn chỉnh sửa một bản ghi
    const edit = (record) => {
        setEditingQuantity(record.Quantity);
        setEditingRecord({ ...record });
        setEditingKey(record.key);//cập nhật editingKey để chỉ định rằng bản ghi đang được chỉnh sửa
    };

    //Hàm này được gọi khi người dùng hủy bỏ quá trình chỉnh sửa
    const cancel = () => {
        // xóa thông tin về bản ghi đang được chỉnh sửa
        setEditingKey('');
        setEditingRecord({});
    };

    const handleSave = (record) => {
        const optionIndex = campaignVoucherOptions.findIndex((o) => o.value === record.key);
        if (optionIndex !== -1) {
            const updatedOptions = [...campaignVoucherOptions];
            if (updatedOptions[optionIndex].numberOfItems >= editingQuantity) {
                updatedOptions[optionIndex] = { ...updatedOptions[optionIndex], quantity: editingQuantity };
                setCampaignVoucherOptions(updatedOptions);

                const updatedVouchers = vouchers.map((voucher) => {
                    if (voucher.voucherId === updatedOptions[optionIndex].value) {
                        return { ...voucher, quantity: editingQuantity ? editingQuantity : 1 };
                    }
                    return voucher;
                })
                setVouchers(updatedVouchers);
            }
            else {
                toast.error(`Số lượng không được vượt quá ${updatedOptions[optionIndex].numberOfItems}`)
            }
        }
        setEditingKey('');
        setEditingRecord({});
    };

    if (isWaiting) return;

    const data = selectedItems.map((value, index) => {
        const dataIndex = index + 1;
        const option = campaignVoucherOptions.find((o) => o.value === value);
        const avatarSrc = option?.image !== null ? option?.image : imgDefaultVoucher;
        const price = option?.price || 0;
        const rate = option?.rate || 0;
        const quantity = option?.quantity || 1;
        total += price * rate * quantity;

        return {
            key: value,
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
                            <Title className="title-add-voucher-campaign" level={5}>
                                {option?.label}
                            </Title>
                            <p className="p-column-table">Thương hiệu {option?.brand}</p>
                        </div>
                    </Avatar.Group>{" "}
                </>
            ),
            Price: (
                <>
                    <StackedTime>
                        <span>
                            <TotalIncome>
                                {option?.price.toLocaleString("vi-VN")}
                                <img className="shape-avatar-campaign-bean" src={greenBean} />
                            </TotalIncome>
                        </span>
                    </StackedTime>
                </>
            ),
            Rate: (
                <>
                    <StackedTime>
                        <span>
                            <TotalIncome>
                                {option?.rate}
                            </TotalIncome>
                        </span>
                    </StackedTime>
                </>
            ),
            Quantity: option?.quantity,
            Available: (
                <TotalIncome>
                    {option?.numberOfItems}
                </TotalIncome>
            )
        };
    });

    const footer = () => {
        return (
            <>
                <div className="cost-container">
                    <div>
                        <label className="cost-label">Số dư ví:</label>
                        {walletBrand?.greenWalletBalance > total ? (
                            <TotalCost>
                                {formatCurrency(walletBrand?.greenWalletBalance)}
                                <img className="shape-avatar-campaign-bean" src={greenBean} />
                            </TotalCost>
                        ) : (
                            <TotalNotEnough>
                                {formatCurrency(walletBrand?.greenWalletBalance)}
                                <img className="shape-avatar-campaign-bean" src={greenBean} />
                            </TotalNotEnough>
                        )}
                    </div>
                    <div>
                        <label className="cost-label">Tổng cộng:</label>
                        <TotalCost>
                            {formatCurrency(total)}
                            <img className="shape-avatar-campaign-bean" src={greenBean} />
                        </TotalCost>
                    </div>
                </div>
            </>
        );
    };

    const handleSelectVoucher = (value) => {
        setSelectedItems(value);

        const updatedItems = value.map((option) => ({
            voucherId: option,
            quantity: 1,
            fromIndex: 0,
            description: '',
            state: true
        }));

        setVouchers((prevSelectedItems) => {
            const existingIds = prevSelectedItems.map((item) => item.voucherId);
            const uniqueItems = updatedItems.filter((item) => !existingIds.includes(item.voucherId));
            return [...prevSelectedItems, ...uniqueItems];
        });
    };

    const filteredOptions = campaignVoucherOptions.filter((o) => !selectedItems.includes(o.value));

    const handleDelete = (record) => {
        const updatedItems = selectedItems.filter((item) => item !== record.key);
        const updatedItemVouchers = vouchers?.filter((item) => item.voucherId !== record.key);
        setSelectedItems(updatedItems);
        setVouchers(updatedItemVouchers);
    };

    return (
        <>
            <Card className="bottom-voucher-container">
                <Header>
                    <div>
                        Chọn ưu đãi
                    </div>
                </Header>
                <div>
                    <Select
                        mode="multiple"
                        placeholder="Chọn khuyến mãi..."
                        onChange={handleSelectVoucher}
                        className="select-campaign-major"
                        style={{
                            width: '100%'
                        }}
                        showSearch={false}
                        value={selectedItems}
                        //Tạo ra các phần tử JSX tương ứng với từng mục đã chọn. 
                        //Thay thế việc hiển thị giá trị bằng các phần tử JSX đã định dạng trong <Select>
                        tagRender={(props) => {
                            const option = campaignVoucherOptions.find((option) => option.value === props.value);
                            if (!option) return null;

                            return (
                                <Tag className="tag-select-items">
                                    <div className="div-option-major">
                                        <img src={option.image !== null ? option.image : imgDefaultVoucher}
                                            alt="voucher" width={40} height={40} />
                                        <label className="label-option-update">{option.label}</label>
                                    </div>
                                </Tag>

                            );
                        }}
                        maxTagCount={5} // Giới hạn số lượng phần tử đã chọn hiển thị
                        notFoundContent={
                            <div className="font-empty">
                                <Empty description="Đã hết khuyến mãi để chọn" />
                            </div>
                        }
                        disabled={disabled}
                    >
                        {filteredOptions?.map((item) => (
                            <Select.Option key={item.value} value={item.value} label={item.label}>
                                <div className="select-campaign-container">
                                    <div>
                                        <Avatar.Group>
                                            <Avatar
                                                className="shape-avatar-product"
                                                shape="square"
                                                src={item.image !== null ? item.image : imgDefaultVoucher}
                                            />
                                            <div className="avatar-info">
                                                <Title className="title-campaign-voucher" level={5}>{item.label}</Title>
                                                <span>
                                                    Giá tiền:
                                                    <TotalIncome>
                                                        {item.price.toLocaleString("vi-VN")}
                                                        <img className="shape-avatar-campaign-bean" src={greenBean} />
                                                    </TotalIncome>
                                                </span>
                                            </div>
                                        </Avatar.Group>{" "}
                                    </div>
                                    <div>
                                        Tỉ lệ chuyển đổi: {" "}
                                        <span>
                                            <TotalIncome>
                                                {item.rate}.00
                                            </TotalIncome>
                                        </span>
                                    </div>
                                    <div>
                                        Tồn kho: {" "}
                                        <span>
                                            <TotalIncome>
                                                {item.numberOfItems} mã
                                            </TotalIncome>
                                        </span>
                                    </div>
                                </div>
                            </Select.Option>
                        ))}

                    </Select>
                </div>
                <div className="container-table">
                    <Table
                        className="tbl-msc"
                        pagination={false}
                        columns={columns}
                        dataSource={data}
                        locale={{
                            emptyText: (
                                <div className="font-empty">
                                    <Empty description="Danh sách khuyến mãi trống" />
                                </div>
                            ),
                        }}
                    />
                </div>
                <footer>{footer()}</footer>
            </Card>

        </>
    );
}

export default CreateCampaignVoucher;



