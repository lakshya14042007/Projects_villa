import React from 'react'

const About = () => {

  const containerStyle = {
    minHeight: "90vh",
    width: "100%",
    background: "linear-gradient(to right, #0f172a, #111827)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "60px 8%",
    boxSizing: "border-box",
  }

  const cardStyle = {
    width: "100%",
    maxWidth: "1100px",
    background: "#111827",
    borderRadius: "28px",
    padding: "50px",
    border: "1px solid #1e293b",
    boxShadow: "0 15px 35px rgba(0,0,0,0.35)",
    display: "flex",
    gap: "50px",
    flexWrap: "wrap",
  }

  const leftStyle = {
    flex: "1",
    minWidth: "280px",
  }

  const rightStyle = {
    flex: "1",
    minWidth: "280px",
  }

  const headingStyle = {
    fontSize: "3rem",
    color: "#f8fafc",
    fontWeight: "800",
    marginBottom: "20px",
  }

  const spanStyle = {
    color: "#3b82f6",
  }

  const textStyle = {
    color: "#cbd5e1",
    lineHeight: "1.9",
    fontSize: "1rem",
    marginBottom: "25px",
  }

  const skillContainer = {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    marginTop: "25px",
  }

  const skillStyle = {
    padding: "10px 18px",
    borderRadius: "50px",
    background: "rgba(59,130,246,0.15)",
    border: "1px solid rgba(147,197,253,0.25)",
    color: "#93c5fd",
    fontWeight: "600",
    transition: "0.3s ease",
    cursor: "pointer",
  }

  const statsContainer = {
    display: "grid",
    gridTemplateColumns: "repeat(2,1fr)",
    gap: "20px",
    marginTop: "20px",
  }

  const statCard = {
    background: "#0f172a",
    padding: "25px",
    borderRadius: "18px",
    border: "1px solid #1e293b",
    textAlign: "center",
  }

  const statNumber = {
    fontSize: "2rem",
    color: "#3b82f6",
    fontWeight: "800",
    marginBottom: "10px",
  }

  const statText = {
    color: "#cbd5e1",
    fontSize: "0.95rem",
  }

  return (
    <div style={containerStyle}>

      <div style={cardStyle}>

        <div style={leftStyle}>

          <h1 style={headingStyle}>
            About <span style={spanStyle}>Me</span>
          </h1>

          <p style={textStyle}>
            I am a passionate full stack Java developer and frontend enthusiast
            who loves building modern web applications with clean UI and strong logic.
            Currently learning React JS, Servlets, JSP, DSA, and backend development.
          </p>

          <p style={textStyle}>
            My goal is to become a world-class programmer by mastering problem-solving,
            system design, and real-world project development while maintaining a
            strong developer mindset.
          </p>

          <div style={skillContainer}>

            {
              [
                "Java",
                "React JS",
                "JavaScript",
                "HTML",
                "CSS",
                "JDBC",
                "Oracle",
                "Servlet",
                "JSP",
                "DSA"
              ].map((skill) => (
                <span
                  key={skill}
                  style={skillStyle}
                  onMouseEnter={(e) => {
                    e.target.style.background = "#3b82f6"
                    e.target.style.color = "white"
                    e.target.style.transform = "scale(1.05)"
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "rgba(59,130,246,0.15)"
                    e.target.style.color = "#93c5fd"
                    e.target.style.transform = "scale(1)"
                  }}
                >
                  {skill}
                </span>
              ))
            }

          </div>

        </div>

        <div style={rightStyle}>

          <div style={statsContainer}>

            <div style={statCard}>
              <h2 style={statNumber}>6+</h2>
              <p style={statText}>Projects Built</p>
            </div>

            <div style={statCard}>
              <h2 style={statNumber}>100+</h2>
              <p style={statText}>DSA Problems Solved</p>
            </div>

            <div style={statCard}>
              <h2 style={statNumber}>Full Stack</h2>
              <p style={statText}>Learning Journey</p>
            </div>

            <div style={statCard}>
              <h2 style={statNumber}>24/7</h2>
              <p style={statText}>Coding Mindset</p>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default About