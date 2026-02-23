import React, { useState } from "react";

const Login = ({handleLogin}) => {

    console.log(handleLogin)

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email,password)

    console.log("email:", email);
    console.log("password:", password);

    setEmail("");
    setPassword("");
  }

  const styles = {
    container: {
      height: "100vh",
      width: "100vw",
      background: "linear-gradient(135deg, #0f172a, #1e293b)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Inter, sans-serif",
    },
    card: {
      background: "rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(20px)",
      padding: "45px",
      borderRadius: "20px",
      border: "1px solid rgba(255,255,255,0.1)",
      boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
      width: "380px",
      color: "white",
    },
    heading: {
      fontSize: "26px",
      fontWeight: "700",
      marginBottom: "30px",
      textAlign: "center",
      letterSpacing: "1px",
    },
    input: {
      width: "100%",
      padding: "14px 16px",
      marginBottom: "20px",
      borderRadius: "10px",
      border: "1px solid rgba(255,255,255,0.15)",
      background: "rgba(255,255,255,0.08)",
      color: "white",
      fontSize: "14px",
      outline: "none",
      transition: "0.3s ease",
    },
    button: {
      width: "100%",
      padding: "14px",
      borderRadius: "10px",
      border: "none",
      background: "linear-gradient(90deg, #3b82f6, #2563eb)",
      color: "white",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
      boxShadow: "0 10px 20px rgba(37,99,235,0.4)",
      transition: "0.3s ease",
    },
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Welcome</h2>

        <form onSubmit={submitHandler}>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login;
