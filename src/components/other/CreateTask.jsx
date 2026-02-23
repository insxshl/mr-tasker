import React, { useState } from "react";

function CreateTask() {

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    assignTo: "",
    category: "",
    description: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    const updatedEmployees = employees.map(emp => {

      if (emp.email === formData.assignTo) {

        const newTask = {
          taskNumber: emp.tasks.length + 1,
          active: true,
          newTask: true,
          completed: false,
          failed: false,
          taskTitle: formData.title,
          description: formData.description,
          taskDate: formData.date,
          category: formData.category
        };

        return {
          ...emp,
          tasks: [...emp.tasks, newTask],
          taskCounts: {
            ...emp.taskCounts,
            active: emp.taskCounts.active + 1,
            newTask: emp.taskCounts.newTask + 1
          }
        };
      }

      return emp;
    });

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    alert("Task Assigned Successfully");

    setFormData({
      title: "",
      date: "",
      assignTo: "",
      category: "",
      description: ""
    });
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    marginBottom: "20px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.15)",
    color: "white",
    fontSize: "14px",
    outline: "none",
    backdropFilter: "blur(10px)",
    transition: "0.3s ease"
  };

  const formWrapper = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px"
  };

  const buttonStyle = {
    marginTop: "10px",
    padding: "14px",
    borderRadius: "14px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
    background: "linear-gradient(135deg, #38bdf8, #2563eb)",
    color: "white",
    boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
    transition: "0.3s"
  }

  return (
    <>
      <h2 style={{ marginBottom: "25px" }}>Create New Task</h2>

      <form onSubmit={handleSubmit}>

        <div style={formWrapper}>

          <input
            style={inputStyle}
            type="text"
            placeholder="Task Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
          />

          <input
            style={inputStyle}
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
          />

          <input
            style={inputStyle}
            type="text"
            placeholder="Assign To (Employee Email)"
            value={formData.assignTo}
            onChange={(e) => setFormData({...formData, assignTo: e.target.value})}
          />

          <input
            style={inputStyle}
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
          />

        </div>

        <textarea
          style={{
            ...inputStyle,
            height: "110px",
            resize: "none"
          }}
          placeholder="Task Description"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
        />

        <button type="submit" style={buttonStyle}>
          Assign Task
        </button>

      </form>
    </>
  )
}

export default CreateTask;
