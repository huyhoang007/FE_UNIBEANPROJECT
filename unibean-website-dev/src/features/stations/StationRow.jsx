import { addHours, format } from "date-fns";
import { vi } from "date-fns/locale";
import { HiPencil, HiTrash } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import Table from "../../ui/Table";
import Tag from "../../ui/Tag";

import { useEffect, useState } from "react";
import logoDefault from "../../assets/images/gas-station.png";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Modal from "../../ui/Modal";
import {
  formatPhoneNumber,
  formattedHours,
  handleValidImageURL,
} from "../../utils/helpers";
import CreateStationForm from "./CreateStationForm";
import { useDeleteStation } from "./useDeleteStation";

const Station = styled.div`
  display: flex;
  align-items: center;
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  gap: 0.5rem;
`;

const StationName = styled.div`
  //show 1 line
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 2;
  display: -webkit-box;
  -webkit-box-orient: vertical;
`;

const Img = styled.img`
  display: block;
  align-items: center;
  width: ${(props) => (props.src ? "50px" : "38px")};
  object-fit: cover;
  object-position: center;
  transform: scale(1.5) translateX(-7px);
  border-radius: 8px;
  padding: 0.5rem 0.5rem;
  margin-left: ${(props) => (props.src ? "2rem" : "0.5rem")};

  content: url(${(props) => (props.src ? props.src : logoDefault)});
`;

const Stacked = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & span:first-child {
    font-weight: 500;
  }

  & span:last-child {
    color: var(--color-grey-500);
  }
`;

const StyledDate = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const StackedTime = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-weight: 500;
`;

const StackedTimeFrameAbove = styled.span`
  color: #2ecc71;
`;

const StackedTimeFrameBelow = styled.span`
  color: red;
`;

const StyledButton = styled.button`
  text-align: left;
  background: none;
  border: none;
  padding: 0.4rem 0.4rem;
  font-size: 1.4rem;
  transition: all 0.2s;

  &:hover {
    background-color: var(--color-grey-50);
    border: 1px solid var(--color-green-600);
    border-radius: 5px;
  }

  & svg {
    width: 2.2rem;
    height: 2.2rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  & svg:hover {
    color: var(--color-green-600);
  }
`;

const StationIndex = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  font-weight: 500;
  color: var(--color-green-400);
  gap: 0.3rem;
`;

const StyledAction = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
`;

const StyledNavigateButton = styled.div`
  background: none;
  border: none;
  cursor: pointer;

  &:hover {
    background-color: var(--color-grey-50);
  }
`;

function StationRow({ station, displayedIndex }) {
  const { isDeleting, deleteStation } = useDeleteStation();
  const {
    id: stationId,
    image,
    dateCreated,
    openingHours,
    closingHours,
    phone,
    status,
    stationName,
    email,
    state,
    stateName,
  } = station;

  const NavigateButton = ({ children }) => {
    const navigate = useNavigate();
    return (
      <StyledNavigateButton onClick={() => navigate(`/stations/${stationId}`)}>
        {children}
      </StyledNavigateButton>
    );
  };
  const statusToTagName = {
    Active: "cyan",
    Inactive: "error",
    Closed: "orange",
  };

  const [isValidImage, setIsValidImage] = useState(true);

  useEffect(() => {
    handleValidImageURL(image)
      .then((isValid) => setIsValidImage(isValid))
      .catch(() => setIsValidImage(false));
  }, [image]);

  return (
    <Table.Row>
      <NavigateButton>
        <StationIndex>{displayedIndex}</StationIndex>
      </NavigateButton>

      <NavigateButton>
        <Station>
          <Img src={isValidImage ? image || "" : logoDefault} />
          <StationName>{stationName}</StationName>
        </Station>
      </NavigateButton>

      <NavigateButton>
        <Stacked>
          <span>{email ? email : "Chưa cập nhật email"}</span>
          <span>
            {phone ? formatPhoneNumber(phone) : "Chưa cập nhật số điện thoại"}
          </span>
        </Stacked>
      </NavigateButton>

      <NavigateButton>
        <StackedTime>
          <span>
            Mở cửa:{" "}
            <StackedTimeFrameAbove>
              {formattedHours(openingHours)}
            </StackedTimeFrameAbove>
          </span>
          <span>
            Đóng cửa:{" "}
            <StackedTimeFrameBelow>
              {formattedHours(closingHours)}
            </StackedTimeFrameBelow>
          </span>
        </StackedTime>
      </NavigateButton>

      <NavigateButton>
        <StyledDate>
          {format(addHours(new Date(dateCreated), 7), "dd MMM yyyy", {
            locale: vi,
          })}
        </StyledDate>
      </NavigateButton>
      <NavigateButton>
        <Tag type={statusToTagName[state]}>{stateName}</Tag>
      </NavigateButton>

      <StyledAction>
        <Modal>
          <Modal.Open opens="edit">
            <StyledButton>
              <HiPencil />
            </StyledButton>
          </Modal.Open>
          <Modal.Window name="edit">
            <CreateStationForm stationToEdit={station} />
          </Modal.Window>

          <Modal.Open opens="delete">
            <StyledButton>
              <HiTrash />
            </StyledButton>
          </Modal.Open>
          <Modal.Window name="delete">
            <ConfirmDelete
              resourceName="trạm nhận hàng"
              disabled={isDeleting}
              onConfirm={() => deleteStation(stationId)}
            />
          </Modal.Window>
        </Modal>
      </StyledAction>
    </Table.Row>
  );
}

export default StationRow;
