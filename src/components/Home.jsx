import React from 'react';
import { Link } from 'react-router-dom'

const Home = () => {

  const containerStyle = {
    minHeight: "90vh",
    width: "100%",
    background: "linear-gradient(to right, #0f172a, #111827)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "0 8%",
    boxSizing: "border-box",
  }

  const contentStyle = {
    maxWidth: "700px",
  }

  const headingStyle = {
    fontSize: "4rem",
    color: "#f8fafc",
    fontWeight: "800",
    lineHeight: "1.2",
    marginBottom: "20px",
  }

  const spanStyle = {
    color: "#3b82f6",
  }

  const textStyle = {
    color: "#cbd5e1",
    fontSize: "1.1rem",
    lineHeight: "1.8",
    marginBottom: "35px",
  }

  const buttonContainer = {
    display: "flex",
    gap: "20px",
  }

  const primaryBtn = {
    padding: "14px 28px",
    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    border: "none",
    borderRadius: "12px",
    color: "white",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s ease",
  }

  const secondaryBtn = {
    padding: "14px 28px",
    background: "transparent",
    border: "1px solid #334155",
    borderRadius: "12px",
    color: "#f8fafc",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s ease",
  }

  return (
    <div style={containerStyle}>

      <div style={contentStyle}>

        <h1 style={headingStyle}>
          Build.
          <span style={spanStyle}> Create.</span>
          <br />
          Showcase.
        </h1>

        <p style={textStyle}>
          Welcome to Project Villa — a modern developer portfolio
          where creativity meets code. Explore projects built with
          React JS, JavaScript, APIs, and full-stack concepts.
        </p>

        <div style={buttonContainer}>

          <button
            style={primaryBtn}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-3px)"
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)"
            }}
          >
            <Link to="/projects">Explore Projects</Link>
          </button>

          <button
            style={secondaryBtn}
            onMouseEnter={(e) => {
              e.target.style.background = "#1e293b"
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent"
            }}
          >
            <Link to="/contact">Contact Me</Link>
          </button>

        </div>

      </div>

    </div>
  )
}

export default Home