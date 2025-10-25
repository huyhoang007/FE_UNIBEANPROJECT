import { Card, Col } from "antd";
import { HiPencil } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import ButtonText from "../../../../ui/ButtonText";
import Heading from "../../../../ui/Heading";
import Row from "../../../../ui/Row";
import Spinner from "../../../../ui/Spinner";
import { NavigateCreateButton } from "../../../../ui/custom/Button/Button";
import ButtonCustom from "../../../../ui/custom/Button/ButtonCustom";
import MyModal from "../../../../ui/custom/Modal/MyModal";
import UniversityFormUpdate from "../../ModalUniversityUpdate/university-form-update";
import UniversityCampus from "../university-campus/campus-list/UniversityCampus";
import { UniversityCampusProvider } from "../university-campus/campus-list/useUniversityCampus";
import UniversityDataBox from "./UniversityDataBox";
import "./scss/UniversityDetail.scss";
import { useUniversityDetails } from "./useUniversityDetails";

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

function UniversityDetail() {
    const { university, isLoading } = useUniversityDetails();
    const navigate = useNavigate();

    if (isLoading) return <Spinner />;

    return (
        <>
            <Container>
                <Row type="horizontal">
                    <HeadingGroup>
                        <Heading as="h1">Thông tin trường đại học</Heading>
                    </HeadingGroup>
                </Row>

                <div className="btn-header">
                    <div>
                        <ButtonText onClick={() => navigate('/universities')}>&larr; Quay lại</ButtonText>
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
                                        Cập nhật thông tin
                                    </StyledContainerButton>
                                </ButtonCustom>
                            </MyModal.Open>
                            <MyModal.Window name="edit">
                                <UniversityFormUpdate universityToEdit={university} />
                            </MyModal.Window>
                        </MyModal>

                        <NavigateCreateButton
                            navigateCreateURL='campuses/create'
                            label='cơ sở' />
                    </div>
                </div>

                <UniversityDataBox university={university} />

                <UniversityCampusProvider>
                    <div className="tabled">
                        <Row>
                            <Col xl={24}>
                                <Card
                                    bordered={false}
                                    className="criclebox tablespace mb-24"
                                    title="Danh sách cơ sở"
                                >
                                    <UniversityCampus />
                                </Card>
                            </Col>
                        </Row>
                    </div>
                </UniversityCampusProvider>
            </Container>
        </>
    );
}

export default UniversityDetail;
