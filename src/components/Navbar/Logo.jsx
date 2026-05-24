import React from 'react'

const Logo = () => {

  const logoStyle = {
    fontSize: "2rem",
    fontWeight: "800",
    color: "#f8fafc",
    letterSpacing: "2px",
    cursor: "pointer",
    transition: "0.3s ease",
    userSelect: "none",
  }

  return (
    <h1
      style={logoStyle}
      onMouseEnter={(e) => {
        e.target.style.color = "#3b82f6"
        e.target.style.transform = "scale(1.03)"
      }}
      onMouseLeave={(e) => {
        e.target.style.color = "#f8fafc"
        e.target.style.transform = "scale(1)"
      }}
    >
      PROJECT VILLA
    </h1>
  )
}

export default Logo