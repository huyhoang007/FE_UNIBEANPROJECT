import { Select } from "antd";
import { useEffect, useState } from "react";
import { AiFillExclamationCircle } from "react-icons/ai";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import storageService from "../../../../services/storageService";
import ButtonText from "../../../../ui/ButtonText";
import Spinner from "../../../../ui/Spinner";
import Textarea from "../../../../ui/Textarea";
import ModalUpdateState from "../../../../ui/custom/Modal/ModalUpdateState";
import { useOrderDetails } from "../useOrderDetails";

const StyledContainerButton = styled.div`
  display: flex;
  align-items: center;
  background: none;
  border: none;
  gap: 0.5rem;
  font-weight: 500;
`;

const Error = styled.div`
  font-size: 1.4rem;
  color: var(--color-red-700);
  display: flex !important;
  justify-content: flex-start !important;
  background: none;
  border: none;
`;

const StyledIcon = styled.div`
  background: none;
  border: none;
  transition: all 0.2s;

  & svg {
    width: 2rem;
    height: 2rem;
    transition: all 0.3s;
  }
`;

export const OrderUpdateState = () => {
    const navigate = useNavigate();
    const { isLoading, isEditing,
        order, editStateOrder,
        stateUpdate, setStateUpdate,
        selectedStates, setSelectedStates,
        isModalVisible, setIsModalVisible } = useOrderDetails();
    const [selectedOptionText, setSelectedOptionText] = useState('');
    const [reasonError, setReasonError] = useState('');
    const { orderId } = useParams();
    const [currentState, setCurrentState] = useState(null);
    const role = storageService.getRoleLogin();

    useEffect(() => {
        if (order) {
            setCurrentState(order.currentStateId);
            setIsModalVisible(false);
        }
    }, [order, currentState]);

    if (isLoading) return <Spinner />;

    const handleOpenModal = (value, option) => {
        setIsModalVisible(true);
        setSelectedStates(value);
        if (option && option.label) {
            setSelectedOptionText(option.label);
        }
        else {
            setSelectedOptionText('');
            setReasonError('');
        }
    }

    const handleUpdateState = () => {
        if (selectedStates === 6 && stateUpdate.note === '') {
            setReasonError('Vui lòng nhập lí do');
            return;
        }
        else {
            const updatedState = { ...stateUpdate, state: selectedStates };
            setStateUpdate(updatedState);
            editStateOrder({ orderId: orderId, data: updatedState });
            setReasonError('');
        }
    };

    const handleModalOk = () => {
        handleUpdateState();
    };

    const handleCloseModal = () => {
        setIsModalVisible(false);
    };

    const renderUpdateState = (value, label) => {
        return (
            <Select.Option value={value} label={label}>
                <StyledContainerButton onClick={handleOpenModal}>
                    <div>
                        <label className="label-option-update">{label}</label>
                    </div>
                </StyledContainerButton>
            </Select.Option>
        );
    }

    const renderSelectOptions = () => {
        switch (currentState) {
            case 1: return (
                <>
                    {renderUpdateState(
                        2,
                        "Xác nhận đơn hàng"
                    )},
                    {renderUpdateState(
                        3,
                        "Chuẩn bị đơn hàng"
                    )},
                    {renderUpdateState(
                        4,
                        "Hàng đã tới trạm"
                    )},
                    {renderUpdateState(
                        5,
                        "Đã nhận hàng"
                    )},
                    {renderUpdateState(
                        6,
                        "Đã hủy"
                    )}
                </>
            );
            case 2: return (
                <>
                    {renderUpdateState(
                        3,
                        "Chuẩn bị đơn hàng"
                    )},
                    {renderUpdateState(
                        4,
                        "Hàng đã tới trạm"
                    )},
                    {renderUpdateState(
                        5,
                        "Đã nhận hàng"
                    )},
                    {renderUpdateState(
                        6,
                        "Đã hủy"
                    )}
                </>
            );
            case 3: return (
                <>
                    {renderUpdateState(
                        4,
                        "Hàng đã tới trạm"
                    )},
                    {renderUpdateState(
                        5,
                        "Đã nhận hàng"
                    )},
                    {renderUpdateState(
                        6,
                        "Đã hủy"
                    )}
                </>
            );
            case 4: return (
                <>
                    {renderUpdateState(
                        5,
                        "Đã nhận hàng"
                    )},
                    {renderUpdateState(
                        6,
                        "Đã hủy"
                    )}
                </>
            )
            default:
                return null;
        }
    }

    return (
        <>
            <ModalUpdateState
                visible={isModalVisible}
                onCloseModal={handleCloseModal}
                onConfirm={handleModalOk}
                content={
                    <span>
                        Bạn có chắc chắn muốn cập nhật trạng thái đơn hàng thành{" "}
                        <strong>{`${selectedOptionText.toUpperCase()}`}</strong>? Hành động này sẽ không thể hoàn tác.
                    </span>
                }
                reason={
                    selectedStates === 6 &&
                    <>
                        <Textarea
                            type="text"
                            id="note"
                            disabled={isEditing}
                            placeholder="Nhập lí do..."
                            onChange={e => setStateUpdate({ ...stateUpdate, note: e.target.value })}
                        />
                        {
                            reasonError && (
                                <Error>
                                    <StyledIcon>
                                        <AiFillExclamationCircle />
                                    </StyledIcon>
                                    {reasonError}
                                </Error>
                            )
                        }
                    </>
                }
                disabled={isEditing}
            />
            <div className="btn-header">
                <div>
                    <ButtonText onClick={() => navigate('/orders')}>&larr; Quay lại</ButtonText>
                </div>
                {
                    role === "Admin" || currentState === 5 || currentState === 6
                        ? (null)
                        : (
                            <Select
                                className="select-update-state"
                                onChange={handleOpenModal}
                                value="Cập nhật trạng thái"
                                optionLabelProp="label"
                            >
                                {renderSelectOptions()}
                            </Select>
                        )
                }
            </div>

        </>
    );
}