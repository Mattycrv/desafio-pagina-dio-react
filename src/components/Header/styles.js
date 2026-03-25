import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: space-between;
  max-width: 100%;
  max-height: 64px;
  padding: ${(props) => (props.isUsuarioHome ? "10px 50px" : "20px 50px")};
  background-color: #151515;
  box-sizing: border-box;
`;

export const Section = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;

  button {
    width: 95px;
    max-height: 26px;
    font-size: 17px;
    background-color: transparent;
    border: none;
    color: white;
    font-weight: bold;
    cursor: pointer;
  }

  img {
    width: 63px;
    height: 26px;
  }
`;

export const InputWrapper = styled.div`
  display: flex;
  background-color: #2d2d37;
  width: 275px;
  height: 30px;
  padding: 0 5px;
  border-radius: 8px;

  input {
    width: 100%;
    background-color: transparent;
    color: white;
    border: none;
    outline: none;
  }

  input::placeholder {
    color: white;
    font-size: 17px;
  }
`;

export const ContainerLogIn = styled.div`
  display: flex;
  align-items: center;
  gap: ${(props) => (props.isUsuarioHome ? "10px" : "20px")};
`;

export const LinkHome = styled.button`
  font-size: 18px;
  background-color: transparent;
  border: none;
  color: white;
  cursor: pointer;
`;

export const BotaoEntrar = styled.button`
  font-size: 18px;
  background-color: #565656;
  color: white;
  border-radius: 11px;
  width: 120px;
  height: 26px;
  border: none;
  cursor: pointer;
`;

export const BotaoCadastrar = styled.button`
  font-size: 18px;
  background-color: #565656;
  color: white;
  border-radius: 11px;
  width: 120px;
  height: 26px;
  border: none;
  cursor: pointer;
`;
