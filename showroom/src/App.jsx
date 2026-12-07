import { Routes, Route, Link } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import './App.css'
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Profile from './pages/Perfil';
import NotFound from './pages/NotFound';
import RoleRouter from './components/RoleRouter';
import Admin from './pages/Admin';
import Employee from './pages/Employee';
import AccessDenied from './pages/AccessDenied';
import Services from './pages/Services';
import Locations from './pages/Locations';


import Nav from './components/Nav';
import Footer from './components/Footer';
import NewAppointment from './pages/NewAppointment';

function App() {

  return (
    <>
      <Nav/>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>

        <Route element={<ProtectedRoute/>}>
          <Route path='/perfil' element={<Profile/>}/>
          <Route path='/services' element={<Services/>}/>
          <Route path='/locations' element={<Locations/>}/>
          <Route path='/new-appointment' element={<NewAppointment/>}/>
          <Route element={<RoleRouter rolesPermitidos={['admin']}/>}>
            <Route path='/admin' element={<Admin/>}/>
          </Route>
          <Route element={<RoleRouter rolesPermitidos={['employee']}/>}>
            <Route path='/employee' element={<Employee/>}/>
          </Route>
        </Route>
        <Route path='/access-denied' element={<AccessDenied/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>

      <Footer/>
    </>
  )
}

export default App
