import React from "react";

const TaskList = ({ data, updateTaskStatus, deleteTask }) => {
  if (!data || !data.tasks) return null;

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  };

  const taskCardStyle = {
    backdropFilter: "blur(20px)",
    background: "rgba(59, 130, 246, 0.12)",
    borderRadius: "18px",
    padding: "20px 25px",
    border: "1px solid rgba(147, 197, 253, 0.3)",
    boxShadow: "0 8px 30px rgba(59,130,246,0.2)",
    transition: "0.3s ease"
  };

  const titleStyle = {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "8px"
  };

  const descStyle = {
    opacity: 0.8,
    marginBottom: "12px"
  };

  const bottomRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
    opacity: 0.7,
    alignItems: "center"
  };

  const statusStyle = (task) => ({
    fontWeight: "600",
    color: task.completed
      ? "#22c55e"
      : task.failed
      ? "#ef4444"
      : task.active
      ? "#3b82f6"
      : "#ffffff"
  });

  const buttonStyle = {
    padding: "6px 14px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "12px",
    marginRight: "8px"
  };

  const handleClick = (index, status) => {
    if (typeof updateTaskStatus === "function") {
      updateTaskStatus(index, status);
    }
  };

  return (
    <div style={containerStyle}>
      {data.tasks.map((task, index) => (
        <div key={index} style={taskCardStyle}>
          <div style={titleStyle}>{task.taskTitle}</div>
          <div style={descStyle}>{task.description}</div>

          <div style={bottomRowStyle}>
            <span>{task.taskDate}</span>
            <span>{task.category}</span>
            <span style={statusStyle(task)}>
              {task.completed
                ? "Completed"
                : task.failed
                ? "Failed"
                : task.active
                ? "Active"
                : "New"}
            </span>
          </div>

          <div style={{ marginTop: "12px" }}>

            {!task.completed && !task.failed && (
              <>
                <button
                  style={{
                    ...buttonStyle,
                    background: "#22c55e",
                    color: "white"
                  }}
                  onClick={() => handleClick(index, "completed")}
                >
                  Completed
                </button>

                <button
                  style={{
                    ...buttonStyle,
                    background: "#ef4444",
                    color: "white"
                  }}
                  onClick={() => handleClick(index, "failed")}
                >
                  Failed
                </button>
              </>
            )}

            {(task.completed || task.failed) && (
              <button
                style={{
                  ...buttonStyle,
                  background: "#6b7280",
                  color: "white"
                }}
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            )}

          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList
