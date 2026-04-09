import { Route, Routes } from "react-router-dom"
import Home from '../pages/Home'
import Agence from '../pages/Agence'
import Projets from '../pages/Projets'

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/agence" element={<Agence/>}/>
      <Route path="/projets" element={<Projets/>}/>
    </Routes>
  )
}

export default MainRoutes