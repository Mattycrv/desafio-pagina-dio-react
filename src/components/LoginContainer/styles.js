import styled from "styled-components";

export const Main = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 100px;
  padding: 100px 100px;
  color: white;
  box-sizing: border-box;
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Inputs = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 15px 0;
`;

export const InputWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid #8647ad;
  background-color: transparent;
`;

export const InputEmail = styled.input`
  background-color: transparent;
  border: none;
  color: white;
  font-size: 17px;
  flex: 2;

  &::placeholder {
    font-size: 17px;
    color: white;
  }

  &:focus {
    outline: none;
  }
`;

export const InputSenha = styled.input`
  background-color: transparent;
  border: none;
  color: white;
  font-size: 17px;
  flex: 2;

  &::placeholder {
    font-size: 17px;
    color: white;
  }

  &:focus {
    outline: none;
  }
`;

export const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  gap: 10px;
  flex-direction: ${(props) => (props.isLogin ? "row" : "column")};

  p {
    max-width: 310px;
  }

  span {
    color: white;
  }
`;

export const EsqueceuSenha = styled.p`
  font-size: 14px;
  font-weight: bold;
  color: #e5e044;
  cursor: pointer;
`;

export const CriarConta = styled.p`
  font-size: 14px;
  font-weight: bold;
  color: #23dd7a;
  cursor: pointer;
`;
