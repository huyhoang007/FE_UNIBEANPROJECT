import styled from "styled-components";

const FileInputImage = styled.input.attrs({ type: "file" })`
  opacity: 0;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
`;

export default FileInputImage;
