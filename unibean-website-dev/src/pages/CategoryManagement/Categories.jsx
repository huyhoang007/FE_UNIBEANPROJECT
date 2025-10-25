import Heading from "../../ui/Heading";
import styled from "styled-components";
import { Tabs } from "antd";
import CategoriesProduct from "./Product/CategoriesProduct";
import VoucherType from "./Voucher/VoucherType";
import CampaignType from "./Campaign/CampaignType";

const Container = styled.div`
  margin: 1rem auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

function Categories() {
  const items = [
    {
      key: "products",
      label: "Sản phẩm",
      children: <CategoriesProduct />,
    },
    {
      key: "vouchers",
      label: "Mã khuyến mãi",
      children: <VoucherType />,
    },
    {
      key: "campaigns",
      label: "Chiến dịch",
      children: <CampaignType />,
    },
  ];
  return (
    <>
      <Container>
        <Heading as="h1">Thể loại </Heading>
        <Tabs defaultActiveKey="products" items={items} />
      </Container>
    </>
  );
}

export default Categories;
