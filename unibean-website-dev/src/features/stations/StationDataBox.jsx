import { addHours, format } from "date-fns";
import { vi } from "date-fns/locale";
import { CiLocationOn } from "react-icons/ci";
import {
  HiOutlineChatBubbleBottomCenterText,
  HiOutlineEnvelope,
  HiOutlineHomeModern,
  HiOutlinePhone,
} from "react-icons/hi2";
import styled from "styled-components";

import { useEffect, useState } from "react";
import logoDefault from "../../assets/images/gas-station.png";
import DataItem from "../../ui/DataItem";
import Heading from "../../ui/Heading";
import Tag from "../../ui/Tag";
import {
  formatPhoneNumber,
  formattedHours,
  handleValidImageURL,
} from "../../utils/helpers";

const StyledStationDataBox = styled.section`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  overflow: hidden;
`;

const Header = styled.header`
  background-color: var(--color-green-600);
  padding: 2rem 4rem;
  color: #e0e7ff;
  font-size: 1.8rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;

  svg {
    height: 3.2rem;
    width: 3.2rem;
  }

  & div:first-child {
    display: flex;
    align-items: center;
    gap: 1.6rem;
    font-weight: 600;
    font-size: 1.8rem;
  }

  & span {
    font-family: "Sono";
    font-size: 2rem;
    margin-left: 4px;
  }
`;

const Section = styled.section`
  padding: 3.2rem 4rem 1.2rem;
`;

const Guest = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  margin-bottom: 1.6rem;
  color: var(--color-grey-500);

  & p:first-of-type {
    font-weight: 500;
    color: var(--color-grey-700);
  }
`;

const Infor = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 1.2rem;
  margin-bottom: 1.6rem;
  color: var(--color-grey-500);
  margin-left: 10%;

  & p:first-of-type {
    font-weight: 500;
    color: var(--color-grey-700);
  }
`;
const FrameContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.6rem 3.2rem;
  border-radius: var(--border-radius-sm);
  margin-top: 2.4rem;
  gap: 5rem;

  background-color: ${(props) =>
    props.isPaid ? "var(--color-green-100)" : "var(--color-yellow-100)"};
  color: ${(props) =>
    props.isPaid ? "var(--color-green-700)" : "var(--color-yellow-700)"};

  & p:last-child {
    text-transform: uppercase;
    font-size: 1.4rem;
    font-weight: 600;
  }

  svg {
    height: 2.4rem;
    width: 2.4rem;
    color: currentColor !important;
  }
`;

const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

const Flag = styled.img`
  width: ${(props) => (props.src ? "40rem" : "40rem")};
  border-radius: var(--border-radius-tiny);
  display: block;
  border: ${(props) => (props.src ? "1px solid var(--color-grey-100)" : null)};

  content: url(${(props) => (props.src ? props.src : logoDefault)});
`;

const Footer = styled.footer`
  padding: 1.6rem 4rem;
  font-size: 1.2rem;
  color: var(--color-grey-500);
  text-align: right;
`;

function StationDataBox({ station }) {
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
    description,
    address,
  } = station;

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
    <StyledStationDataBox>
      <Header>
        <div>
          <HiOutlineHomeModern />

          <span>{stationName}</span>
        </div>

        <div>
          Giờ mở cửa: {formattedHours(openingHours)} &mdash;{" "}
          {formattedHours(closingHours)}
        </div>
      </Header>

      <Section>
        <Guest>
          <Flag
            src={isValidImage ? image || "" : logoDefault}
            alt={`Image of ${stationName}`}
          />
          <Infor>
            <HeadingGroup>
              <Heading as="h1">{stationName}</Heading>
              <Tag type={statusToTagName[state]}>{stateName}</Tag>
            </HeadingGroup>

            {address ? (
              <DataItem icon={<CiLocationOn />} label="Địa chỉ:">
                {address}
              </DataItem>
            ) : (
              <DataItem icon={<CiLocationOn />} label="Địa chỉ:">
                Chưa cập nhật
              </DataItem>
            )}

            {description ? (
              <DataItem
                icon={<HiOutlineChatBubbleBottomCenterText />}
                label="Mô tả:"
              >
                {description}
              </DataItem>
            ) : (
              <DataItem
                icon={<HiOutlineChatBubbleBottomCenterText />}
                label="Mô tả:"
              >
                Chưa cập nhật
              </DataItem>
            )}
          </Infor>
        </Guest>
        {email || phone ? (
          <FrameContainer>
            <DataItem icon={<HiOutlineEnvelope />} label={`Gmail`}>
              {email}
            </DataItem>
            <DataItem icon={<HiOutlinePhone />} label={`Số điện thoại`}>
              {formatPhoneNumber(phone)}
            </DataItem>
          </FrameContainer>
        ) : null}
      </Section>

      <Footer>
        <p>
          Ngày tạo:{" "}
          {format(addHours(new Date(dateCreated), 7), "dd MMM yyyy, p", {
            locale: vi,
          })}
        </p>
      </Footer>
    </StyledStationDataBox>
  );
}

export default StationDataBox;
