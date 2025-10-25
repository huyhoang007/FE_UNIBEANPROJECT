import { HiPencil } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import ButtonGroup from "../../../ui/ButtonGroup";
import ButtonText from "../../../ui/ButtonText";
import Heading from "../../../ui/Heading";
import Row from "../../../ui/Row";
import Spinner from "../../../ui/Spinner";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import MyModal from "../../../ui/custom/Modal/MyModal";
import StaffFormUpdate from "../ModalStaffUpdate/staff-form-update";
import StaffDataBox from "./StaffDataBox";
import { useStaffDetails } from "./useStaffDetails";


const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

const StyledContainerButton = styled.div`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  gap: 0.5rem;
  font-weight: 500;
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

function StaffDetail() {
    const { staff, isLoading } = useStaffDetails();
    const navigate = useNavigate();

    if (isLoading) return <Spinner />;

    return (
        <>
            <Container>
                <Row type="horizontal">
                    <HeadingGroup>
                        <Heading as="h1">Thông tin nhân viên</Heading>
                    </HeadingGroup>
                </Row>

                <ButtonGroup>
                    <ButtonText onClick={() => navigate('/staffs')}>&larr; Quay lại</ButtonText>

                    <MyModal>
                        <MyModal.Open opens="edit">
                            <ButtonCustom>
                                {" "}
                                <StyledContainerButton>
                                    <StyledButton>
                                        <HiPencil />
                                    </StyledButton>
                                    Chỉnh sửa
                                </StyledContainerButton>
                            </ButtonCustom>
                        </MyModal.Open>
                        <MyModal.Window name="edit">
                            <StaffFormUpdate staffToEdit={staff} />
                        </MyModal.Window>
                    </MyModal>
                </ButtonGroup>

                <StaffDataBox staff={staff} />
            </Container>
        </>
    );
}

export default StaffDetail;
