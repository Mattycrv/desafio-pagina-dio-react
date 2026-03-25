import userPic from '../../assets/userPic.jpg';
import { UserPicture } from './styles';

function UserPic () {
    return (
        <UserPicture src={userPic} alt='Foto do Usuário'/>
    )
}

export default UserPic;