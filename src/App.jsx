import { useState } from "react"
import FullScreenNav from "./components/Nav/FullScreenNav"
import Navbar from "./components/Nav/Navbar"
import MainRoutes from "./routes/MainRoutes"

const App = () => {

  const [navOpen, setNavOpen] = useState(false)

  return (
    <main>
      <Navbar navOpen={navOpen} setNavOpen={setNavOpen} />
      <FullScreenNav navOpen={navOpen} setNavOpen={setNavOpen} />
      <MainRoutes />
    </main>
  )
}

export default App