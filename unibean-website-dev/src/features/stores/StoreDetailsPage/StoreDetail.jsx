import { HiPencil } from "react-icons/hi2";
import { Link, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import ButtonGroup from "../../../ui/ButtonGroup";
import ButtonText from "../../../ui/ButtonText";
import Heading from "../../../ui/Heading";
import Row from "../../../ui/Row";
import Spinner from "../../../ui/Spinner";
import ButtonCustom from "../../../ui/custom/Button/ButtonCustom";
import StoreDataBox from "./StoreDataBox";
import { useStoreDetails } from "./useStoreDetails";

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

function StoreDetail() {
  const { store, isLoading } = useStoreDetails();
  const { storeId } = useParams();
  const { brandId } = useParams();
  const navigate = useNavigate();

  if (isLoading) return <Spinner />;

  return (
    <>
      <Container>
        <Row type="horizontal">
          <HeadingGroup>
            <Heading as="h1">Thông tin cửa hàng</Heading>
          </HeadingGroup>
        </Row>

        <ButtonGroup>
          {brandId ? (
            <ButtonText onClick={() => navigate(`/brands/${brandId}`)}>
              &larr; Quay lại
            </ButtonText>
          ) : (
            <>
              <ButtonText onClick={() => navigate("/stores")}>
                &larr; Quay lại
              </ButtonText>
              <Link
                className="link-navigate"
                to={`/stores/edit/${storeId}`}
                state={{ store }}
              >
                <ButtonCustom>
                  <StyledContainerButton>
                    <StyledButton>
                      <HiPencil />
                    </StyledButton>
                    Chỉnh sửa
                  </StyledContainerButton>
                </ButtonCustom>
              </Link>
            </>
          )}
        </ButtonGroup>
        <StoreDataBox store={store} />
      </Container>
    </>
  );
}

export default StoreDetail;
