import Heading from "../../ui/Heading";
import Row from "../../ui/Row";
import StateTable from "../../features/states/StateTable";
import StateTableOperations from "../../features/states/StateTableOperations";
import FilterOperations from "../../features/states/FilterOperations";
import styled from "styled-components";

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

function States() {
  return (
    <>
      <Container>
        <Heading as="h1">Tình trạng đơn hàng</Heading>
        <Row type="horizontal">
          <FilterOperations />
          <StateTableOperations />
        </Row>
        <Row>
          <StateTable />
        </Row>
      </Container>
    </>
  );
}

export default States;
