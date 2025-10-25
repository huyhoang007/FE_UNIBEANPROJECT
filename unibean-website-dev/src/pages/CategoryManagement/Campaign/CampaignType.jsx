import Heading from "../../../ui/Heading";
import Row from "../../../ui/Row";
import CampaignTypeTable from "../../../features/categories/campaignType/CampaignTypeTable";
import FilterOperations from "../../../features/categories/campaignType/FilterOperations";
import styled from "styled-components";
import CampaignTypeTableOperations from "../../../features/categories/campaignType/CampaignTypeTableOperations";

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

function CampaignType() {
  return (
    <>
      <Container>
        <Heading as="h1">Danh sách thể loại chiến dịch</Heading>
        <Row type="horizontal">
          <FilterOperations />
          <CampaignTypeTableOperations />
        </Row>
        <Row>
          <CampaignTypeTable />
        </Row>
      </Container>
    </>
  );
}

export default CampaignType;
