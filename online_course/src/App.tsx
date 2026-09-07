import './App.css'
import {Routes , Route} from 'react-router'
import Mainpage from './Pages/Mainpage'


function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Mainpage />}></Route>
      </Routes>
      
      
    </>
  )
}

export default App
