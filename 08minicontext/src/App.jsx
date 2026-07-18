import UserContextProvider from './Context/UserContextProvider'
import './App.css'
import Profile from './components/profile'
import Login from './components/Login'

function App() {

  return (
    <UserContextProvider>
      <h1>Start</h1>
      <Login/>
      <Profile/>
    </UserContextProvider>
  )
}

export default App
