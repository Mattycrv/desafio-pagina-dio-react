import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ContainerInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 368px;
  color: white;
`;

export const HomeButton = styled.button`
  margin-top: 70px;
  background-color: #e4105d;
  width: 177px;
  height: 41px;
  color: white;
  font-size: 17px;
  border-radius: 27px;
  border: 1px solid #e4105d;
  box-shadow: inset 0 0 0 4px #1e192c;
  cursor: pointer;
`;

export const Main = styled.div`
  display: flex;
  flex-direction: space-between;
  justify-self: center;
  padding: 100px 100px;
  gap: 200px;

  img {
    width: 630px;
    height: 400px;
  }
`;
