import React, { useState } from "react";

const styles = {
  container: {
    minHeight: "calc(100vh - 70px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "60px 0",
    margin: "0 0 -50px 0",
    boxSizing: "border-box"
  },
  wave: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "40%"
  },
  content: {
    display: "flex",
    width: "90%",
    alignItems: "center",
    zIndex: 2,
    maxWidth: "1200px",
    gap: "50px"
  },
  leftSide: {
    flex: 1,
    color: "white",
    paddingRight: "30px"
  },
  welcomeTitle: {
    fontSize: "48px",
    fontWeight: "bold",
    margin: 0,
    lineHeight: "1.2"
  },
  userTitle: {
    fontSize: "42px",
    fontWeight: "bold",
    margin: "15px 0 20px 0",
    lineHeight: "1.2"
  },
  subtitle: {
    fontSize: "18px",
    lineHeight: "1.6",
    opacity: "0.9"
  },
  loginForm: {
    flex: "0 0 400px",
    background: "white",
    borderRadius: "16px",
    padding: "50px",
    boxShadow: "0px 20px 60px rgba(0,0,0,0.2)",
    backdropFilter: "blur(10px)"
  },
  loginTitle: {
    marginBottom: "10px",
    fontSize: "28px",
    fontWeight: "600",
    color: "#333"
  },
  loginSubtitle: {
    marginBottom: "30px",
    color: "#666",
    fontSize: "16px"
  },
  inputGroup: {
    marginBottom: "20px"
  },
  passwordGroup: {
    marginBottom: "30px"
  },
  label: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#333",
    display: "block",
    marginBottom: "8px"
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    border: "2px solid #e1e5e9",
    borderRadius: "8px",
    fontSize: "16px",
    boxSizing: "border-box",
    outline: "none",
    transition: "all 0.3s ease",
    backgroundColor: "#f8f9fa"
  },
  button: {
    width: "100%",
    padding: "16px",
    backgroundColor: "#ff6600",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "18px",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(255, 102, 0, 0.3)"
  }
};

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  //const userName = "College"; // Always fixed

  const handleLogin = (e) => {
    e.preventDefault();
    // always clear inputs after submit
    setEmail("");
    setPassword("");
  };

  const handleInputFocus = (e) => {
    e.target.style.borderColor = "#667eea";
    e.target.style.backgroundColor = "#fff";
  };

  const handleInputBlur = (e) => {
    e.target.style.borderColor = "#e1e5e9";
    e.target.style.backgroundColor = "#f8f9fa";
  };

  const handleButtonEnter = (e) => {
    e.target.style.backgroundColor = "#e55a00";
    e.target.style.transform = "translateY(-2px)";
    e.target.style.boxShadow = "0 6px 20px rgba(255, 102, 0, 0.4)";
  };

  const handleButtonLeave = (e) => {
    e.target.style.backgroundColor = "#ff6600";
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "0 4px 15px rgba(255, 102, 0, 0.3)";
  };

  return (
    <div style={styles.container}>
      {/* Wave background */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        style={styles.wave}
      >
        <path
          fill="#ffffff"
          fillOpacity="0.3"
          d="M0,224L48,224C96,224,192,224,288,213.3C384,203,480,181,576,170.7C672,160,768,160,864,181.3C960,203,1056,245,1152,240C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
        <path
          fill="#ffffff"
          fillOpacity="0.6"
          d="M0,192L48,170.7C96,149,192,107,288,101.3C384,96,480,128,576,154.7C672,181,768,203,864,213.3C960,224,1056,224,1152,224C1248,224,1344,224,1392,224L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>

      {/* Content */}
      <div style={styles.content}>
        {/* Left Side */}
        <div style={styles.leftSide}>
          <h1 style={styles.welcomeTitle}>Welcome College Mentor!</h1>
          {/* <h1 style={styles.userTitle}>{userName}!</h1> */}
          <p style={styles.subtitle}>
            Experience your dashboard at more ease and security
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div style={styles.loginForm}>
          <h2 style={styles.loginTitle}>Login</h2>
          <p style={styles.loginSubtitle}>
            Sign in to your account to continue.
          </p>
          <form onSubmit={handleLogin}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@yourdomain.com"
                required
                style={styles.input}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
              />
            </div>
            <div style={styles.passwordGroup}>
              <label style={styles.label}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                style={styles.input}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
              />
            </div>
            <button
              type="submit"
              style={styles.button}
              onMouseEnter={handleButtonEnter}
              onMouseLeave={handleButtonLeave}
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;