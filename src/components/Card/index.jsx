import { ContainerCard, Infos, ContainerImg, ContainerUsuario, UserName, CardTitle, Hashtags, UltimaPostagem, Descricao } from './styles';
import imgCard from '../../assets/imgCard.png';
import UserPic from '../UserPic/index';

function Card() {
    return (
        <>
            <ContainerCard>
                <ContainerImg>
                    <img src={imgCard} alt='Banner'/>
                </ContainerImg>
                <Infos>
                    <ContainerUsuario>
                        <UserPic />
                        <div>
                            <UserName>Mateus de Carvalho</UserName>
                            <UltimaPostagem>Há 8 minutos</UltimaPostagem>
                        </div>
                    </ContainerUsuario>
                    <div>
                        <CardTitle>Projeto para curso de HTML e CSS</CardTitle>
                        <Descricao>Projeto feito no curso de html e css no bootcamp da dio do Global avanade... <span>Ver Mais</span></Descricao>
                    </div>
                    <Hashtags>#HTML #CSS #Javascript</Hashtags>
                </Infos>
                        
            </ContainerCard>
        </>
    )
}

export default Card;