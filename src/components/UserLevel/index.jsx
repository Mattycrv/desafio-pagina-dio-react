import UserPic from '../UserPic/index';
import { UserName, BarraExterna, BarraInterna, CardLevel } from './styles';

function UserLevel () {
    return (
        <CardLevel>
            <UserPic />
            <div>
                <UserName>Mateus de Carvalho</UserName>
                <BarraExterna><BarraInterna style={{width: '36%'}}></BarraInterna></BarraExterna>
            </div>
        </CardLevel>
    )
}

export default UserLevel;