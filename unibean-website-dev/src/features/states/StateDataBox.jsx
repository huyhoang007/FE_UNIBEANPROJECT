import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { HiOutlineHomeModern } from "react-icons/hi2";
import styled from "styled-components";

import DataItem from "../../ui/DataItem";
import { Flag } from "../../ui/Flag";

const StyledStateDataBox = styled.section`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  overflow: hidden;
`;

const Header = styled.header`
  background-color: var(--color-brand-500);
  padding: 2rem 4rem;
  color: #e0e7ff;
  font-size: 1.8rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;

  svg {
    height: 3.2rem;
    width: 3.2rem;
  }

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    font-weight: 600;
    font-size: 1.8rem;
  }

  & span {
    font-family: "Sono";
    font-size: 2rem;
    margin-left: 4px;
  }
`;

const Section = styled.section`
  padding: 3.2rem 4rem 1.2rem;
`;

const Guest = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  margin-bottom: 1.6rem;
  color: var(--color-grey-500);

  & p:first-of-type {
    font-weight: 500;
    color: var(--color-grey-700);
  }
`;

const Infor = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 1.2rem;
  margin-bottom: 1.6rem;
  color: var(--color-grey-500);
  margin-left: 10%;

  & p:first-of-type {
    font-weight: 500;
    color: var(--color-grey-700);
  }
`;

const Footer = styled.footer`
  padding: 1.6rem 4rem;
  font-size: 1.2rem;
  color: var(--color-grey-500);
  text-align: right;
`;

// A purely presentational component
function StateDataBox({ state }) {
  const { stateName, dateCreated, dateUpdated, description, image } = state;

  return (
    <StyledStateDataBox>
      <Header>
        <div>
          <HiOutlineHomeModern />
          <span>{stateName}</span>
        </div>
      </Header>

      <Section>
        <Guest>
          {image && <Flag src={image} alt={`Sate of ${stateName}`} />}
          <Infor>
            <p>{stateName}</p>
            <DataItem label="Mô tả">{description}</DataItem>
          </Infor>
        </Guest>
      </Section>

      <Footer>
        <p>
          Ngày tạo:{" "}
          {format(new Date(dateCreated), "dd MMM yyyy, p", { locale: vi })}
        </p>
      </Footer>
    </StyledStateDataBox>
  );
}

export default StateDataBox;
