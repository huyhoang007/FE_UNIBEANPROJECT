import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { FaBusinessTime } from "react-icons/fa";
import { FaListCheck } from "react-icons/fa6";
import { HiArchiveBox, HiArchiveBoxArrowDown, HiPencil } from "react-icons/hi2";
import { MdOutlineCancel } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";
import styled from "styled-components";
import Modal from "../../ui/Modal";
import Table from "../../ui/Table";
import Tag from "../../ui/Tag";
import CreateStateForm from "./CreateStateForm";

const State = styled.div`
  display: flex;
  align-items: center;
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  gap: 1rem;
`;

const Description = styled.div`
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 1;
  display: -webkit-box;
  -webkit-box-orient: vertical;
`;

const Stacked = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
    font-size: 1.2rem;
  }
`;

const StyledButton = styled.button`
  display: flex;
  align-items: center;
  text-align: left;
  background: none;
  border: none;
  padding: 0.6rem 0.6rem;
  font-size: 1.5rem;
  font-weight: lighter;
  transition: all 0.2s;
  gap: 1rem;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 2.2rem;
    height: 2.2rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }
`;

const StateIndex = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  font-weight: 500;
  color: var(--color-green-400);
  gap: 0.3rem;
`;

const StyledImageState = styled.button`
  text-align: left;
  background-color: var(--color-green-400);
  border: none;
  padding: 0.6rem 0.6rem;
  border-radius: 1000px;
  /* font-size: 1.4rem; */
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-50);
  }

  & svg {
    width: 2.2rem;
    height: 2.2rem;
    color: var(--color-grey-0);
    transition: all 0.3s;
  }
`;

const StyledAction = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const iconMapping = {
  "Đặt hàng thành công": <HiArchiveBox />,
  "Xác nhận đơn hàng": <FaListCheck />,
  "Chuẩn bị đơn hàng": <FaBusinessTime />,
  "Hàng đã tới trạm": <TbTruckDelivery />,
  "Đã nhận hàng": <HiArchiveBoxArrowDown />,
};

export default function StateRow({ state, displayedIndex }) {
  const {
    id: stateId,
    stateName,
    image,
    description,
    dateCreated,
    dateUpdated,
    state: stateOfStates,
    status,
  } = state;
  const statusToTagName = {
    true: "cyan",
    false: "error",
  };

  const stateIcon = iconMapping[stateName] || <MdOutlineCancel />;

  return (
    <Table.Row>
      <StateIndex>{displayedIndex}</StateIndex>
      <State>
        <StyledImageState>{stateIcon}</StyledImageState>

        {stateName}
      </State>
      <Description>{description}</Description>
      <Stacked>
        {format(new Date(dateCreated), "dd MMM yyyy", { locale: vi })}
      </Stacked>
      <Tag type={statusToTagName[stateOfStates]}>
        {stateOfStates ? "Active" : "Inactive"}
      </Tag>

      <StyledAction>
        <Modal>
          <Modal.Open opens="edit">
            <StyledButton>
              <HiPencil />
            </StyledButton>
          </Modal.Open>
          <Modal.Window name="edit">
            <CreateStateForm stateToEdit={state} />
          </Modal.Window>
        </Modal>
      </StyledAction>
    </Table.Row>
  );
}
