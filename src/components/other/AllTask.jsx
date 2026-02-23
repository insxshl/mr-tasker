import React from "react";

const AllTasks = () => {

  const employees = JSON.parse(localStorage.getItem("employees")) || [];

  const cardStyle = {
    backdropFilter: "blur(12px)",
    background: "rgba(173, 216, 230, 0.15)",
    borderRadius: "15px",
    padding: "20px",
    marginBottom: "20px",
    border: "1px solid rgba(255,255,255,0.3)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }

  return (
    <div>
      <h2 style={{ marginBottom: "20px" }}>Employees Overview</h2>

      {employees.map((emp, index) => (
        <div key={index} style={cardStyle}>
          
          <div>
            <h3>{emp.name}</h3>
            <p>{emp.email}</p>
          </div>

          <div style={{ textAlign: "right" }}>
            <p>Total: {emp.tasks?.length || 0}</p>
            <p>New: {emp.taskCounts?.newTask || 0}</p>
            <p>Completed: {emp.taskCounts?.completed || 0}</p>
            <p>Failed: {emp.taskCounts?.failed || 0}</p>
          </div>

        </div>
      ))}
    </div>
  )
}

export default AllTasks
