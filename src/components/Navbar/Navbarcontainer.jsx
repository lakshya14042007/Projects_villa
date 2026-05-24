import React from 'react'
import Logo from './Logo'
import Navbar from './Navbar'
import styles from "./Navbarcontainer.module.css"

const Navbarcontainer = () => {
  return (
    <nav className={styles.nav}>
      <Logo/>
      <Navbar/>
    </nav>
  )
}

export default Navbarcontainer
