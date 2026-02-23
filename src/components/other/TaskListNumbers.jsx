import React from "react";

const TaskListNumbers = ({ data }) => {
  if (!data || !data.taskCounts) return null;

  const { active, newTask, completed, failed } = data.taskCounts;

  const containerStyle = {
    display: "flex",
    gap: "20px",
    marginBottom: "30px"
  };

  const boxStyle = {
    flex: 1,
    backdropFilter: "blur(20px)",
    background: "rgba(59, 130, 246, 0.15)",   // light blue glass
    borderRadius: "18px",
    padding: "25px",
    border: "1px solid rgba(147, 197, 253, 0.3)",
    boxShadow: "0 8px 32px rgba(59,130,246,0.25)",
    textAlign: "center",
    transition: "0.3s ease"
  };

  const titleStyle = {
    fontSize: "16px",
    opacity: 0.8,
    marginBottom: "10px"
  };

  const numberStyle = {
    fontSize: "32px",
    fontWeight: "700"
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <div style={titleStyle}>Active</div>
        <div style={numberStyle}>{active}</div>
      </div>

      <div style={boxStyle}>
        <div style={titleStyle}>New</div>
        <div style={numberStyle}>{newTask}</div>
      </div>

      <div style={boxStyle}>
        <div style={titleStyle}>Completed</div>
        <div style={numberStyle}>{completed}</div>
      </div>

      <div style={boxStyle}>
        <div style={titleStyle}>Failed</div>
        <div style={numberStyle}>{failed}</div>
      </div>
    </div>
  )
}

export default TaskListNumbers
