import { HiMiniPlus } from "react-icons/hi2";
import styled from "styled-components";
import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import CreateStationForm from "./CreateStationForm";

const StyledContainerButton = styled.div`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  gap: 0.2rem;
`;

const StyledButton = styled.div`
  background: none;
  border: none;
  transition: all 0.2s;

  & svg {
    width: 2rem;
    height: 2rem;
    color: var(--color-grey-0);
    transition: all 0.3s;
  }
`;

export default function AddStation() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="station-form">
          <Button>
            <StyledContainerButton>
              <StyledButton>
                <HiMiniPlus />
              </StyledButton>
              Thêm trạm nhận hàng
            </StyledContainerButton>
          </Button>
        </Modal.Open>
        <Modal.Window name="station-form">
          <CreateStationForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}
