import { Tag } from "antd";
import { HiOutlineEnvelope, HiOutlineHomeModern, HiOutlinePhone } from "react-icons/hi2";
import styled from "styled-components";
import imgDefaultUniversity from "../../../../assets/images/university.png";
import DataItem from "../../../../ui/DataItem";
import { Flag } from "../../../../ui/Flag";
import Heading from "../../../../ui/Heading";
import { formatDateTime, formatPhoneNumber, useImageValidity } from "../../../../utils/helpers";
import "./scss/UniversityDataBox.scss";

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
const Price = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.6rem 3.2rem;
  border-radius: var(--border-radius-sm);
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

const Footer = styled.footer`
  padding: 1.6rem 4rem;
  font-size: 1.2rem;
  color: var(--color-grey-500);
  text-align: right;
`;

function UniversityDataBox({ university }) {
  const {
    id: universityId,
    image,
    universityName,
    dateCreated,
    phone,
    email,
    state,
    description,
    link,
    numberOfCampuses,
    numberOfStudents
  } = university;
  const universityImage = image;
  const isValidImages = useImageValidity(university, universityImage);

  return (
    <StyledStationDataBox>
      <Header>
        <div>
          <HiOutlineHomeModern />
          <span>{universityName}</span>
        </div>
      </Header>

      <Section>
        <Guest>
          <Flag src={isValidImages.find(universityImage => true) ? universityImage : imgDefaultUniversity} />

          <Infor>
            <HeadingGroup>
              <Heading as="h1">{universityName}</Heading>
              <Tag className="status-tag" color={state ? "cyan" : "error"}>
                {state ? "Hoạt động" : "Không hoạt động"}
              </Tag>
            </HeadingGroup>

            <div className='campus-details-information'>
              <label>
                Số lượng cơ sở: {' '}
              </label>
              <span>
                {numberOfCampuses}
              </span>
            </div>

            <div className='campus-details-information'>
              <label>
                Số lượng sinh viên theo học: {' '}
              </label>
              <span>
                {numberOfStudents}
              </span>
            </div>

            <div className="campus-details-description">
              {description}
            </div>

            {
              link !== null && link !== "null" ? (
                <div className="link-web-uni">
                  <label>
                    Website: {' '}
                  </label>

                  <span>
                    <a className="link-website" href={link} target="_blank">{link}</a>
                  </span>
                </div>
              ) : (
                null
              )
            }

          </Infor>
        </Guest>

        <Price>
          <DataItem icon={<HiOutlineEnvelope />} label={`Gmail`}>
            {email}
          </DataItem>
          <DataItem icon={<HiOutlinePhone />} label={`Số điện thoại`}>
            {formatPhoneNumber(phone)}
          </DataItem>
        </Price>
      </Section>

      <Footer>
        <p>
          Ngày tạo:{" "}
          {formatDateTime(dateCreated)}
        </p>
      </Footer>
    </StyledStationDataBox>
  );
}

export default UniversityDataBox;
