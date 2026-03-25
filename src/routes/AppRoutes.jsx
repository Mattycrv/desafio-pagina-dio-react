import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/index';
import Login from '../pages/Login/index';
import Cadastro from '../pages/cadastro/index'
import UsuarioHome from '../pages/Usuario-home/index'

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path='/Login' element={<Login />} />
            <Route path='/Cadastro' element={<Cadastro />} />
            <Route path='/Usuario-home' element={<UsuarioHome />} />
        </Routes>
    )
}

export default AppRoutes;