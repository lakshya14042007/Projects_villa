import React from 'react'
import Navbarcontainer from './components/Navbar/Navbarcontainer'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Navbarcontainer/>
      <section>
        <Outlet/>
      </section>
    </div>
  )
}

export default App
