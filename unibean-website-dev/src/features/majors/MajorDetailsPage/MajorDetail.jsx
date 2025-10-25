import { HiPencil } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import ButtonText from "../../../ui/ButtonText";
import Heading from "../../../ui/Heading";
import Row from "../../../ui/Row";
import Spinner from "../../../ui/Spinner";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import MyModal from "../../../ui/custom/Modal/MyModal";
import MajorForm from "../ModalMajor/major-form";
import MajorDataBox from "./MajorDataBox";
import { useMajorDetails } from "./useMajorDetails";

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

function MajorDetail() {
    const { major, isLoading } = useMajorDetails();
    const navigate = useNavigate();

    if (isLoading) return <Spinner />;

    return (
        <>
            <Container>
                <Row type="horizontal">
                    <HeadingGroup>
                        <Heading as="h1">Thông tin chuyên ngành học</Heading>
                    </HeadingGroup>
                </Row>

                <div className="btn-header">
                    <div>
                        <ButtonText onClick={() => navigate('/majors')}>&larr; Quay lại</ButtonText>
                    </div>
                    <div className="btn-uni-camp">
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
                                <MajorForm majorToEdit={major} />
                            </MyModal.Window>
                        </MyModal>
                    </div>
                </div>

                <MajorDataBox major={major} />
            </Container>
        </>
    );
}

export default MajorDetail;
