import { BotaoCadastrar, BotaoEntrar, Container, ContainerLogIn, LinkHome, Section, InputWrapper } from './styles';
import { MdSearch, MdArrowDropDownCircle } from 'react-icons/md';
import logotipo from '../../assets/logo-dio.png';
import UserPic from '../UserPic/index';
import { useLocation } from 'react-router-dom';

const Header = () => {
    const location = useLocation();
    const isUsuarioHomePage = location.pathname === '/Usuario-home';

    if(isUsuarioHomePage) {
        return (
            <Container isUsuarioHome>
                <Section>
                    <img src={logotipo} alt='Logotipo da DIO'/>
                    <InputWrapper>
                        <MdSearch style={{color: 'white', fontSize: '26px'}} />
                        <input type='text' placeholder='Buscar...'/>
                    </InputWrapper>
                    <button>Live Code</button>
                    <button>Global</button>
                </Section>
                <ContainerLogIn isUsuarioHome>
                    <UserPic />
                    <MdArrowDropDownCircle style={{color: 'white', cursor: 'pointer'}}/>
                </ContainerLogIn>
            </Container>
        )
    } else {
        return (
            <Container>
                    <img src={logotipo} alt='Logotipo da DIO'/>
                    <ContainerLogIn>
                        <LinkHome>Home</LinkHome>
                        <BotaoEntrar>Entrar</BotaoEntrar>
                        <BotaoCadastrar>Cadastrar</BotaoCadastrar>
                    </ContainerLogIn>
            </Container>
        )
    }
}

export default Header;