import { HiMiniPlus } from "react-icons/hi2";
import styled from "styled-components";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import MyModal from "../../../ui/custom/Modal/MyModal";
import CreateRequestForm from "./CreateRequestForm";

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

export default function AddRequest() {
    return (
        <div>
            <MyModal>
                <MyModal.Open opens="request-form">
                    <ButtonCustom>
                        <StyledContainerButton>
                            <StyledButton>
                                <HiMiniPlus />
                            </StyledButton>
                            Thêm yêu cầu mới
                        </StyledContainerButton>
                    </ButtonCustom>
                </MyModal.Open>
                <MyModal.Window name="request-form">
                    <CreateRequestForm />
                </MyModal.Window>
            </MyModal>
        </div>
    );
}
