import Heading from "../../../ui/Heading";
import Row from "../../../ui/Row";
import styled from "styled-components";
import FilterOperations from "../../../features/categories/category/FilterOperations";
import CategoryTableOperations from "../../../features/categories/category/CategoryTableOperations";
import CategoryTable from "../../../features/categories/category/CategoryTable";

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

function CategoriesProduct() {
  return (
    <>
      <Container>
        <Heading as="h1">Danh sách thể loại sản phẩm</Heading>
        <Row type="horizontal">
          <FilterOperations />
          <CategoryTableOperations />
        </Row>
        <Row>
          <CategoryTable />
        </Row>
      </Container>
    </>
  );
}

export default CategoriesProduct;
