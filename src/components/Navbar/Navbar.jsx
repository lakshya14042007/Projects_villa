import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const navStyle = {
    display: "flex",
    alignItems: "center",
    gap: "30px",
  }

  const [hovered, setHovered] = useState("")

  const linkStyle = (name) => ({
    textDecoration: "none",
    color: hovered === name ? "#3b82f6" : "#e2e8f0",
    fontSize: "1rem",
    fontWeight: "600",
    transition: "0.3s ease",
    cursor: "pointer",
  })

  return (
    <div style={navStyle}>

      <Link
        to="/"
        style={linkStyle("home")}
        onMouseEnter={() => setHovered("home")}
        onMouseLeave={() => setHovered("")}
      >
        Home
      </Link>

      <Link
        to="/projects"
        style={linkStyle("projects")}
        onMouseEnter={() => setHovered("projects")}
        onMouseLeave={() => setHovered("")}
      >
        Projects
      </Link>

      <Link
        to="/about"
        style={linkStyle("about")}
        onMouseEnter={() => setHovered("about")}
        onMouseLeave={() => setHovered("")}
      >
        About
      </Link>

      <Link
        to="/contact"
        style={linkStyle("contact")}
        onMouseEnter={() => setHovered("contact")}
        onMouseLeave={() => setHovered("")}
      >
        Contact
      </Link>

    </div>
  )
}

export default Navbar