import { Switch, Tabs } from "antd";
import { useEffect, useState } from "react";
import { HiMiniCheck, HiMiniXMark } from "react-icons/hi2";
import styled from "styled-components";
import Button from "../../ui/Button";
import ButtonGroup from "../../ui/ButtonGroup";
import ConfirmUpdateState from "../../ui/ConfirmUpdateState";
import Modal from "../../ui/Modal";
import ChallengesByStudentId from "./ChallengesByStudentId";
import ConfirmUpdateStateReason from "./ConfirmUpdateStateReason";
import HistoriesByStudentId from "./HistoriesByStudentId";
import OrdersByStudentId from "./OrdersByStudentId";
import StudentDataBoxDetail from "./StudentDataBoxDetail";
import VouchersStudent from "./VouchersStudent";
import WishlistsByStudentId from "./WishlistsByStudentId";
import { useEditStudentState } from "./useEditStudentState";

const StyledStudentDataBox = styled.section`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  overflow: hidden;
`;

const Section = styled.section`
  padding: 3.2rem 4rem 1.2rem;
`;

const Guest = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.2rem;
  margin-bottom: 1.6rem;
  color: var(--color-grey-500);

  & p:first-of-type {
    font-weight: 500;
    color: var(--color-grey-700);
  }
`;

const ContainerButton = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: center;
  color: var(--color-green-600);
  font-weight: 600;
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

function StudentDataBoxContainer({ student }) {
  const { id: studentId, state } = student;
  const { isEditingState, editStudentState } = useEditStudentState();
  const [switchState, setSwitchState] = useState(state === "Active");
  const [tempSwitchState, setTempSwitchState] = useState(switchState);
  const [activeTabKey, setActiveTabKey] = useState("students");

  useEffect(() => {
    setSwitchState(state === "Active");
  }, [state]);

  const handleSwitchChange = (checked) => {
    setTempSwitchState(checked);
  };

  const handleConfirmStateUpdate = () => {
    setSwitchState(tempSwitchState);
    const newStateId = tempSwitchState ? 2 : 3;
    editStudentState(newStateId);
  };

  let operations = null;

  if (activeTabKey === "students") {
    if (state === "Pending") {
      operations = (
        <ButtonGroup>
          <Modal>
            <Modal.Open opens="update-state-approve">
              <Button $variations="approve">
                <StyledContainerButton>
                  <StyledButton>
                    <HiMiniCheck />
                  </StyledButton>
                  Chấp thuận
                </StyledContainerButton>
              </Button>
            </Modal.Open>
            <Modal.Window name="update-state-approve">
              <ConfirmUpdateState
                resourceName="chấp thuận duyệt"
                color="approve"
                disabled={isEditingState}
                onConfirm={() => editStudentState(2)}
              />
            </Modal.Window>
          </Modal>
          <Modal>
            <Modal.Open opens="update-state-reject">
              <Button $variations="reject">
                <StyledContainerButton>
                  <StyledButton>
                    <HiMiniXMark />
                  </StyledButton>
                  Từ chối
                </StyledContainerButton>
              </Button>
            </Modal.Open>
            <Modal.Window name="update-state-reject">
              <ConfirmUpdateStateReason
                resourceName="từ chối duyệt"
                color="reject"
                disabled={isEditingState}
                onConfirm={() => editStudentState(4)}
              />
            </Modal.Window>
          </Modal>
        </ButtonGroup>
      );
    } else if (state === "Active") {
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
              resourceName="cập nhật trạng thái không hoạt động"
              color="primary"
              disabled={isEditingState}
              onConfirm={handleConfirmStateUpdate}
            />
          </Modal.Window>
        </Modal>
      );
    } else if (state === "Inactive") {
      operations = (
        <Modal>
          <Modal.Open opens="update-state-inactive">
            <ContainerButton>
              <div>Cập nhật trạng thái</div>
              <Switch checked={switchState} onChange={handleSwitchChange} />
            </ContainerButton>
          </Modal.Open>
          <Modal.Window name="update-state-inactive">
            <ConfirmUpdateState
              resourceName="cập nhật trạng thái hoạt động"
              color="primary"
              disabled={isEditingState}
              onConfirm={handleConfirmStateUpdate}
            />
          </Modal.Window>
        </Modal>
      );
    }
  }

  const items = [
    {
      key: "students",
      label: "Thông tin sinh viên",
      children: <StudentDataBoxDetail student={student} />,
    },
    {
      key: "orders",
      label: "Đơn hàng",
      children: <OrdersByStudentId />,
    },
    {
      key: "histories",
      label: "Lịch sử",
      children: <HistoriesByStudentId />,
    },
    {
      key: "challenges",
      label: "Thử thách",
      children: <ChallengesByStudentId />,
    },
    {
      key: "vouchers",
      label: "Ưu đãi",
      children: <VouchersStudent />,
    },
    {
      key: "wishlists",
      label: "Yêu thích",
      children: <WishlistsByStudentId />,
    },
  ];

  return (
    <StyledStudentDataBox>
      <Section>
        <Guest>
          <Tabs
            defaultActiveKey="students"
            activeKey={activeTabKey}
            onChange={(key) => setActiveTabKey(key)}
            tabBarExtraContent={operations}
            items={items}
          />
        </Guest>
      </Section>
    </StyledStudentDataBox>
  );
}

export default StudentDataBoxContainer;
