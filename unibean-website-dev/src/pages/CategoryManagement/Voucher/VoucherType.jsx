import styled from "styled-components";
import Heading from "../../../ui/Heading";
import Row from "../../../ui/Row";
import FilterOperations from "../../../features/categories/voucherType/FilterOperations";
import VoucherTypeTable from "../../../features/categories/voucherType/VoucherTypeTable";
import VoucherTypeTableOperations from "../../../features/categories/voucherType/VoucherTypeTableOperations";

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

function VoucherType() {
  return (
    <>
      <Container>
        <Heading as="h1">Danh sách thể loại mã khuyến mãi</Heading>
        <Row type="horizontal">
          <FilterOperations />
          <VoucherTypeTableOperations />
        </Row>
        <Row>
          <VoucherTypeTable />
        </Row>
      </Container>
    </>
  );
}

export default VoucherType;
