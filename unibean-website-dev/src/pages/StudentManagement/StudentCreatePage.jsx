import Row from "../../ui/Row";
import styled from "styled-components";
import Heading from "../../ui/Heading";
import StudentCreateBox from "../../features/students/StudentCreateBox";

const Container = styled.div`
  margin: 0 auto 3rem;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
  justify-content: center;
`;

export default function StudentCreatePage() {
  return (
    <Container>
      <Row type="horizontal">
        <HeadingGroup>
          <Heading as="h1">Thêm sinh viên</Heading>
        </HeadingGroup>
      </Row>
      <StudentCreateBox />
    </Container>
  );
}
