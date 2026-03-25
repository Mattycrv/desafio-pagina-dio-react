import styled from "styled-components";

export const ContainerCard = styled.div`
  display: flex;
  flex-direction: column;
  width: 767px;
  height: 320px;
  border: none;
  border-radius: 7px;
  background-color: white;
  color: white;
`;

export const ContainerImg = styled.div`
  width: 100%;

  img {
    object-fit: cover;
    width: 767px;
    height: 160px;
    border-radius: 5px;
    border: none;
  }
`;

export const Infos = styled.div`
  width: 100%;
  height: 100%;
  padding: 15px;
  display: flex;
  border-radius: 0px 0px 5px 5px;
  border: none;
  flex-direction: column;
  gap: 10px;
  background-color: #3b4651;
  box-sizing: border-box;
`;

export const ContainerUsuario = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const UltimaPostagem = styled.div`
  font-size: 12px;
`;

export const UserName = styled.p`
  font-weight: bold;
  font-size: 17px;
`;

export const CardTitle = styled.p`
  font-size: 17px;
  font-weight: bold;
`;

export const Descricao = styled.p`
  font-size: 12px;

  span {
    font-weight: bold;
  }
`;

export const Hashtags = styled.p`
  font-size: 12px;
  font-weight: 700;
  color: #ffffff70;
`;
