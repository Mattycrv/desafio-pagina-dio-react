import Header from '../../components/Header/index';
import Card from '../../components/Card/index';
import UserLevel from '../../components/UserLevel';
import { Main, Container, RankTitle } from './style';

function UsuarioHome () {
    return (
        <>
            <Header></Header>
            <Main>
                <Container>
                    <h2>Feed</h2>
                    <Card></Card>
                    <Card></Card>
                    <Card></Card>
                    <Card></Card>
                    <Card></Card>
                </Container>
                <Container>
                    <RankTitle># RANKING 5 TOP DA SEMANA</RankTitle>
                    <UserLevel />
                    <UserLevel />
                    <UserLevel />
                    <UserLevel />
                    <UserLevel />
                </Container>
            </Main>
        </>
    )
};

export default UsuarioHome; 