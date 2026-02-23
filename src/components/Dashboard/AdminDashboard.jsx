import React from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTasks from "../other/AllTask";

const AdminDashboard = ({ handleLogout }) => {

  const pageStyle = {
    minHeight: "100vh",
    padding: "40px",
    background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
    fontFamily: "Arial",
    color: "white"
  }

  const glassBox = {
    backdropFilter: "blur(15px)",
    background: "rgba(255, 255, 255, 0.08)",
    borderRadius: "20px",
    padding: "25px",
    marginBottom: "30px",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
  }

  return (
    <div style={pageStyle}>

      <Header />

      <button
        onClick={handleLogout}
        style={{
          padding: "10px 20px",
          background: "rgba(255,0,0,0.7)",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          color: "white",
          marginBottom: "25px"
        }}
      >
        Logout
      </button>

      <div style={glassBox}>
        <CreateTask />
      </div>

      <div style={glassBox}>
        <AllTasks />
      </div>

    </div>
  )
}

export default AdminDashboard
