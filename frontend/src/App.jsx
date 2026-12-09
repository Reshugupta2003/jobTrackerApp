import { Outlet, useNavigate } from 'react-router-dom'
import {Header, Footer} from './components/index'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { login, logout } from './store/authSlice.js'
import AuthService from '../Backend_Connection/auth'

function App() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState(false);
  
  // we not write async on useEffect directly, so we create a function inside useEffect to handle async operation and we also called it inside useEffect.
  useEffect(() => {
    const checkUser = async () => {
    try{
      const userData = await AuthService.getUserData();
      if(userData){
        dispatch(login({userData}))
      }
      else{
        // navigate('/pre-login');
        dispatch(logout());
        console.error('No user data found');
      }
    }
    catch(err){
      // navigate('/pre-login');
      dispatch(logout());
      console.error('Error checking user:', err);
    }
  };
 
  checkUser();
}, [dispatch]);

  return (
    <div className={`min-h-screen md:grid ${
      isHeaderCollapsed
        ? "md:grid-cols-[76px_minmax(0,1fr)]"
        : "md:grid-cols-[248px_minmax(0,1fr)]"
    }`}>
      <Header
        isCollapsed={isHeaderCollapsed}
        onToggleCollapsed={() => setIsHeaderCollapsed((current) => !current)}
      />
      <div className="flex min-h-screen min-w-0 flex-col">
        <main className="min-w-0 flex-1 pt-16 md:pt-0">
          <Outlet/>
        </main>
        <Footer/>
      </div>
    </div>
  )
}

export default App
