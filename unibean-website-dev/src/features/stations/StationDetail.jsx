import { Switch } from "antd";
import styled from "styled-components";
import Button from "../../ui/Button";
import ButtonGroup from "../../ui/ButtonGroup";
import ButtonText from "../../ui/ButtonText";
import Heading from "../../ui/Heading";
import Row from "../../ui/Row";
import StationDataBox from "./StationDataBox";

import { useEffect, useState } from "react";
import { HiMiniXMark, HiPencil } from "react-icons/hi2";
import { useMoveBack } from "../../hooks/useMoveBack";
import Modal from "../../ui/Modal";
import Spinner from "../../ui/Spinner";
import ConfirmUpdateState from "./ConfirmUpdateState";
import CreateStationForm from "./CreateStationForm";
import { useEditStationState } from "./useEditStationState";
import { useStation } from "./useStation";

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

const ContainerButton = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;
  color: var(--color-green-600);
  font-weight: 600;
`;

function StationDetail() {
  const moveBack = useMoveBack();
  const { station, isLoading } = useStation();
  const { isEditingState, editStationState } = useEditStationState();
  const [switchState, setSwitchState] = useState(false);
  const [tempSwitchState, setTempSwitchState] = useState(false);

  useEffect(() => {
    if (station) {
      setSwitchState(station.state === "Active");
    }
  }, [station]);

  const handleSwitchChange = (checked) => {
    setTempSwitchState(checked);
  };

  const handleConfirmStateUpdate = () => {
    setSwitchState(tempSwitchState);
    const newStateId = tempSwitchState ? 1 : 2;
    editStationState(newStateId);
  };

  let operations = null;

  if (station) {
    if (station.state === "Active") {
      operations = (
        <ButtonGroup>
          <Modal>
            <Modal.Open opens="update-state-inactive">
              <ContainerButton>
                <div>Cập nhật trạng thái</div>
                <Switch checked={switchState} onChange={handleSwitchChange} />
              </ContainerButton>
            </Modal.Open>
            <Modal.Window name="update-state-inactive">
              <ConfirmUpdateState
                resourceName="cập nhật trạng thái không hoạt động"
                color="primary"
                disabled={isEditingState}
                onConfirm={handleConfirmStateUpdate}
              />
            </Modal.Window>
          </Modal>
          <Modal>
            <Modal.Open opens="update-state-close1">
              <Button $variations="reject">
                <StyledContainerButton>
                  <StyledButton>
                    <HiMiniXMark />
                  </StyledButton>
                  Đóng trạm
                </StyledContainerButton>
              </Button>
            </Modal.Open>
            <Modal.Window name="update-state-close1">
              <ConfirmUpdateState
                resourceName="đóng trạm"
                color="reject"
                disabled={isEditingState}
                onConfirm={() => editStationState(3)}
              />
            </Modal.Window>
          </Modal>
        </ButtonGroup>
      );
    } else if (station.state === "Closed") {
      operations = (
        <Modal>
          <Modal.Open opens="update-state-active">
            <ContainerButton>
              <div>Cập nhật trạng thái</div>
              <Switch checked={switchState} onChange={handleSwitchChange} />
            </ContainerButton>
          </Modal.Open>
          <Modal.Window name="update-state-active">
            <ConfirmUpdateState
              resourceName="cập nhật trạng thái"
              color="primary"
              disabled={isEditingState}
              onConfirm={handleConfirmStateUpdate}
            />
          </Modal.Window>
        </Modal>
      );
    } else if (station.state === "Inactive") {
      operations = (
        <ButtonGroup>
          <Modal>
            <Modal.Open opens="update-state">
              <ContainerButton>
                <div>Cập nhật trạng thái</div>
                <Switch checked={switchState} onChange={handleSwitchChange} />
              </ContainerButton>
            </Modal.Open>
            <Modal.Window name="update-state">
              <ConfirmUpdateState
                resourceName="cập nhật trạng thái hoạt động"
                color="primary"
                disabled={isEditingState}
                onConfirm={handleConfirmStateUpdate}
              />
            </Modal.Window>
          </Modal>
          <Modal>
            <Modal.Open opens="update-state-close2">
              <Button $variations="reject">
                <StyledContainerButton>
                  <StyledButton>
                    <HiMiniXMark />
                  </StyledButton>
                  Đóng trạm
                </StyledContainerButton>
              </Button>
            </Modal.Open>
            <Modal.Window name="update-state-close2">
              <ConfirmUpdateState
                resourceName="đóng trạm"
                color="reject"
                disabled={isEditingState}
                onConfirm={() => editStationState(3)}
              />
            </Modal.Window>
          </Modal>
        </ButtonGroup>
      );
    }
  } else null;

  if (isLoading) return <Spinner />;

  return (
    <>
      <Container>
        <Row type="horizontal">
          <HeadingGroup>
            <Heading as="h1">Trạm nhận hàng </Heading>
          </HeadingGroup>
        </Row>

        <ButtonGroup>
          <ButtonGroup>
            <ButtonText onClick={moveBack}>&larr; Quay lại</ButtonText>

            <Modal>
              <Modal.Open opens="edit">
                <Button $variations="primary">
                  {" "}
                  <StyledContainerButton>
                    <StyledButton>
                      <HiPencil />
                    </StyledButton>
                    Chỉnh sửa
                  </StyledContainerButton>
                </Button>
              </Modal.Open>
              <Modal.Window name="edit">
                <CreateStationForm stationToEdit={station} />
              </Modal.Window>
            </Modal>
          </ButtonGroup>
          {operations}
        </ButtonGroup>

        <StationDataBox station={station} />
      </Container>
    </>
  );
}

export default StationDetail;
