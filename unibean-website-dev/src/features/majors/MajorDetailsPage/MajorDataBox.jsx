import { Tag } from "antd";
import { HiOutlineHomeModern } from "react-icons/hi2";
import styled from "styled-components";
import imgDefaultMajor from "../../../assets/images/majority.png";
import { Flag } from "../../../ui/Flag";
import Heading from "../../../ui/Heading";
import { formatDateTime, useImageValidity } from "../../../utils/helpers";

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

function MajorDataBox({ major }) {
  const {
    id: majorId,
    image,
    majorName,
    dateCreated,
    state,
    description,
    numberOfCampaigns,
    numberOfStudents
  } = major;
  const majorImage = image;
  const isValidImages = useImageValidity(major, majorImage);

  return (
    <StyledStationDataBox>
      <Header>
        <div>
          <HiOutlineHomeModern />
          <span>{majorName}</span>
        </div>
      </Header>

      <Section>
        <Guest>
          <Flag src={isValidImages.find(majorImage => true) ? majorImage : imgDefaultMajor} />

          <Infor>
            <HeadingGroup>
              <Heading as="h1">{majorName}</Heading>
              <Tag className="status-tag" color={state ? "cyan" : "error"}>
                {state ? "Hoạt động" : "Không hoạt động"}
              </Tag>
            </HeadingGroup>

            <div className='campus-details-information'>
              <label>
                Số chiến dịch đã tham gia: {' '}
              </label>
              <span>
                {numberOfCampaigns}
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
              {description ? description : "Chưa cập nhật mô tả"}
            </div>

          </Infor>
        </Guest>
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

export default MajorDataBox;
