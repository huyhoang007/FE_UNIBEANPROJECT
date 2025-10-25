import styled from "styled-components";
import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import CreateStateForm from "./CreateStateForm";
import { HiMiniPlus } from "react-icons/hi2";

const StyledContainerButton = styled.div`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  gap: 0.2rem;
`;

const StyledButton = styled.button`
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

export default function AddState() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="state-form">
          <Button>
            <StyledContainerButton>
              <StyledButton>
                <HiMiniPlus />
              </StyledButton>
              Add new state
            </StyledContainerButton>
          </Button>
        </Modal.Open>
        <Modal.Window name="state-form">
          <CreateStateForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}
