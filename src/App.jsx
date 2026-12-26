import './App.css'
import CreateStudent from './CreateStudent'
import ViewStudent from './ViewStudent'
import Page404 from './Page404'
import EditStudent from './EditStudent'
import NavBar from './NavBar'
import {BrowserRouter, Routes, Route} from "react-router-dom"
function App() {

  return (
    <>
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path='/' element={<CreateStudent/>} />
          <Route path='/viewstudent' element={<ViewStudent/>} />
          <Route path='/editstudent' element={<EditStudent/>} />
          <Route path='*' element={<Page404/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
