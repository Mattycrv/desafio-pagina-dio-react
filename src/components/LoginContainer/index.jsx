import { useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import Botao from '../../components/Botao/index'
import { MdOutlineEmail, MdLockOutline, MdPersonOutline } from 'react-icons/md';
import { Main, Inputs, InputEmail, InputSenha, Container, EsqueceuSenha, CriarConta, InputWrapper, Wrapper } from './styles'

function LoginContainer () {
    const { register, handleSubmit, formState: { errors }} = useForm();

    function onSubmit(data) {
        console.log(data);
    }

    const location = useLocation();
    const isLoginPage = location.pathname === '/Login';

    if (isLoginPage) {
        return (
            <>
                <Main>
                    <div>
                        <h1 style={{fontSize:'40px', width: '575px'}}>A plataforma para você aprender com experts, dominar as principais tecnologias e entrar mais rápido nas empresas mais desejadas.</h1>
                    </div>
                    <Container>
                        <h1>Faça seu cadastro</h1>
                        <p>Faça se login e make the charge._</p>
                        <Inputs onSubmit={handleSubmit(onSubmit)}>
                            <InputWrapper>
                                <MdOutlineEmail style={{color: '#8647ad'}}/>
                                <InputEmail 
                                    type='email' 
                                    placeholder='E-mail'
                                    {...register('email', {required: true})}
                                />
                                {errors.email && <span style={{color: 'red', fontSize: '12px'}}>E-mail obrigatório</span>}
                            </InputWrapper>
                            <InputWrapper>
                                <MdLockOutline style={{color: '#8647ad'}}/>
                                <InputSenha 
                                    type='password' 
                                    placeholder='Password'
                                    {...register('password', { required: true, minLength: 6})}
                                />
                                {errors.password && <span style={{color: 'red', fontSize: '12px'}}>Senha é obrigatória (min. 6 caracteres)</span>}
                            </InputWrapper>
                            <Botao></Botao>
                        </Inputs>
                        <Wrapper isLogin>
                            <EsqueceuSenha>Esqueci minha senha</EsqueceuSenha>
                            <CriarConta>Criar conta</CriarConta>
                        </Wrapper>
                    </Container>
                </Main>            
            </>
        )
    } else {
        return (
            <>
                <Main>
                    <div>
                        <h1 style={{fontSize:'40px', width: '575px'}}>A plataforma para você aprender com experts, dominar as principais tecnologias e entrar mais rápido nas empresas mais desejadas.</h1>
                    </div>
                    <Container>
                        <h1>Comece agora grátis</h1>
                        <p>Crie sua conta e make the charge._</p>
                        <Inputs>
                            <InputWrapper>
                                <MdPersonOutline style={{color: '#8647ad'}}/>
                                <InputEmail type='text' placeholder='Nome completo'/>
                            </InputWrapper>
                            <InputWrapper>
                                <MdOutlineEmail style={{color: '#8647ad'}}/>
                                <InputEmail type='text' placeholder='E-mail'/>
                            </InputWrapper>
                            <InputWrapper>
                                <MdLockOutline style={{color: '#8647ad'}}/>
                                <InputSenha type='password' placeholder='Password'/>
                            </InputWrapper>
                        </Inputs>
                        <Botao></Botao>
                        <Wrapper>
                            <p>Ao clicar em "criar minha conta grátis", declaro que aceito as Políticas de Privacidade e os Termos de Uso da DIO.</p>
                            <CriarConta><span>Já tenho conta.</span> Fazer login</CriarConta>
                        </Wrapper>
                    </Container>
                </Main> 
            </>
        )
    }
}

export default LoginContainer;