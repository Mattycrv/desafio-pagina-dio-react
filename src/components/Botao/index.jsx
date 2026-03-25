import { BotaoLogin } from './styles';
import { useLocation } from 'react-router-dom';

function Botao() {
    const location = useLocation();
    const isLoginPage = location.pathname === '/Login';

    if (isLoginPage) {
        return (
            <>
                <BotaoLogin type='submit'>Entrar</BotaoLogin>
            </>
        )
    } else {
        return (
            <>
                <BotaoLogin type='submit'>Criar minha conta</BotaoLogin>
            </>
        )
    }
}

export default Botao;