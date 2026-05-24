import React from 'react'

const Contact = () => {

  const containerStyle = {
    minHeight: "90vh",
    width: "100%",
    background: "linear-gradient(to right, #0f172a, #111827)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "50px 20px",
    boxSizing: "border-box",
  }

  const cardStyle = {
    width: "100%",
    maxWidth: "700px",
    background: "#111827",
    padding: "40px",
    borderRadius: "24px",
    border: "1px solid #1e293b",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  }

  const headingStyle = {
    color: "#f8fafc",
    fontSize: "2.8rem",
    fontWeight: "800",
    marginBottom: "15px",
  }

  const spanStyle = {
    color: "#3b82f6",
  }

  const textStyle = {
    color: "#cbd5e1",
    lineHeight: "1.7",
    marginBottom: "35px",
    fontSize: "1rem",
  }

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  }

  const inputStyle = {
    width: "100%",
    padding: "15px 18px",
    borderRadius: "12px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "#f8fafc",
    fontSize: "1rem",
    outline: "none",
    boxSizing: "border-box",
  }

  const textareaStyle = {
    ...inputStyle,
    resize: "none",
    minHeight: "140px",
  }

  const buttonStyle = {
    padding: "15px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    color: "white",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
    transition: "0.3s ease",
  }

  return (
    <div style={containerStyle}>

      <div style={cardStyle}>

        <h1 style={headingStyle}>
          Contact <span style={spanStyle}>Me</span>
        </h1>

        <p style={textStyle}>
          Have a project idea, collaboration, or just want to connect?
          Send a message and let's build something awesome together.
        </p>

        <form style={formStyle}>

          <input
            type="text"
            placeholder="Enter your name"
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Enter your email"
            style={inputStyle}
          />

          <textarea
            placeholder="Write your message..."
            style={textareaStyle}
          ></textarea>

          <button
            type="submit"
            style={buttonStyle}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-3px)"
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)"
            }}
          >
            Send Message
          </button>

        </form>

      </div>

    </div>
  )
}

export default Contact