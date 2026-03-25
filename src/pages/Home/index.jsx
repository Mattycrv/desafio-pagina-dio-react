import Header from '../../components/Header';
import { Container, ContainerInfo, HomeButton, Main } from './styles'
import bannerImg from '../../assets/banner.png'

const Home = () => {
    return (
        <>
            <Header></Header>
            <Main>
                <Container>
                    <ContainerInfo>
                        <h1><span style={{color: '#E4105D', fontSize: '40px'}}>Implemente</span></h1>
                        <h1 style={{fontSize: '40px'}}>o seu futuro global agora!</h1>
                        <p style={{fontSize: '18px'}}>Domine as tecnologias utilizadas pelas empresas mais inovadoras do mundo e encare seu novo desafio profissional, evoluindo em comunidade com os melhores experts.</p>
                    </ContainerInfo>

                <HomeButton>Começar agora</HomeButton>
                </Container>

                <img src={bannerImg} />
            </Main>
        </>
    )
}

export default Home ;