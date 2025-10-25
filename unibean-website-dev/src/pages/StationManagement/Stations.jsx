import styled from "styled-components";
import FilterOperations from "../../features/stations/FilterOperations";
import StationTable from "../../features/stations/StationTable";
import StationTableOperations from "../../features/stations/StationTableOperations";
import Heading from "../../ui/Heading";
import Row from "../../ui/Row";
import storageService from "../../services/storageService";
import StationStaff from "../../features/stations/StationStaff";

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

function Stations() {
  const role = storageService.getRoleLogin();
  return (
    <>
      {role === "Admin" && (
        <Container>
          <Heading as="h1">Trạm nhận hàng</Heading>
          <Row type="horizontal">
            <FilterOperations />
            <StationTableOperations />
          </Row>
          <Row>
            <StationTable />
          </Row>
        </Container>
      )}

      {role === "Staff" && <StationStaff />}
    </>
  );
}

export default Stations;
