import { Avatar, Card, Empty, Table, Typography } from "antd";
import React, { useContext, useEffect, useState } from "react";
import styled from "styled-components";
import imgDefaultVoucher from "../../../assets/images/coupon.png";
import greenBean from "../../../assets/images/dauxanh.png";
import { NextPrevContext } from "../../../context/NextPrevContext";
import { formatCurrency } from "../../../utils/helpers";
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

function ReviewCampaignVoucher() {
    const { Title } = Typography;
    const { newCampaign } = useContext(NextPrevContext);
    const { campaignVouchers } = useCreateCampaignVoucher();
    const { isWaiting, walletBrand } = useGetWalletBrand();
    const [campaignVoucherOptions, setCampaignVoucherOptions] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);

    useEffect(() => {
        if (newCampaign?.campaignDetails !== undefined) {
            const selectedVoucherIds = newCampaign?.campaignDetails?.map((option) => option.voucherId);
            setSelectedItems(selectedVoucherIds);
        }
    }, []);

    useEffect(() => {
        getVoucherSelectBox();
    }, [campaignVouchers]);

    const getVoucherSelectBox = () => {
        const filteredCampaignVouchers = campaignVouchers?.filter(c => c.state);
        if (filteredCampaignVouchers?.length > 0) {
            const checkRemainingItem = filteredCampaignVouchers.filter(v => v.numberOfItems > 0);
            if (checkRemainingItem.length > 0) {
                setCampaignVoucherOptions(checkRemainingItem?.map((c) => {
                    if (newCampaign?.campaignDetails) {
                        const existingVoucher = newCampaign?.campaignDetails?.find((voucher) => voucher.voucherId === c.id);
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
            title: 'Số lượng',
            dataIndex: 'Quantity',
            key: 'Quantity',
            align: "center"
        },
        {
            title: 'Thành tiền',
            dataIndex: 'Total',
            key: 'Total',
            align: "center"
        }
    ];

    if (isWaiting) return;

    let total = 0;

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
            Quantity: (
                <>
                    <StackedTime>
                        <span>
                            <TotalIncome>{option?.quantity}</TotalIncome>
                        </span>
                    </StackedTime>
                </>
            ),
            Total: (
                <>
                    <StackedTime>
                        <span>
                            <TotalIncome>
                                {(price * rate * quantity).toLocaleString("vi-VN")}
                            </TotalIncome>
                        </span>
                    </StackedTime>
                </>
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

    return (
        <>
            <Card className="bottom-voucher-container">
                <Header>
                    <div>
                        Ưu đãi
                    </div>
                </Header>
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

export default ReviewCampaignVoucher;


