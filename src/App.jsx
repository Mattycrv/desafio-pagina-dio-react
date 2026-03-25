import './App.css'
import GlobalStyle from './styles/global';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes'

function App() {
  
  return (
    <>
    <BrowserRouter>
      <AppRoutes />
      <GlobalStyle />
    </BrowserRouter>
    </>
  )
}

export default App;
