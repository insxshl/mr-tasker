import React, { useState, useEffect } from "react";
import TaskListNumbers from "../other/TaskListNumbers";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = ({ data, handleLogout }) => {
  if (!data) return null;

  const [employee, setEmployee] = useState(data);

  useEffect(() => {
    const employees = JSON.parse(localStorage.getItem("employees")) || [];
    const updatedEmployee = employees.find(
      e => e.email === data.email
    );

    if (updatedEmployee) {
      setEmployee(updatedEmployee);
    }
  }, [data]);

  const updateTaskStatus = (taskIndex, status) => {

    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    const updatedEmployees = employees.map(emp => {

      if (emp.email === employee.email) {

        const updatedTasks = [...emp.tasks];
        const currentTask = updatedTasks[taskIndex];

        currentTask.active = false;
        currentTask.newTask = false;
        currentTask.completed = false;
        currentTask.failed = false;

        if (status === "completed") {
          currentTask.completed = true;
        }

        if (status === "failed") {
          currentTask.failed = true;
        }

        const newCounts = {
          active: updatedTasks.filter(t => t.active).length,
          newTask: updatedTasks.filter(t => t.newTask).length,
          completed: updatedTasks.filter(t => t.completed).length,
          failed: updatedTasks.filter(t => t.failed).length
        };

        return {
          ...emp,
          tasks: updatedTasks,
          taskCounts: newCounts
        };
      }

      return emp;
    })

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    const updatedEmployee = updatedEmployees.find(
      e => e.email === employee.email
    );

    setEmployee(updatedEmployee);
  };

  const deleteTask = (taskIndex) => {

    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    const updatedEmployees = employees.map(emp => {

      if (emp.email === employee.email) {

        const updatedTasks = emp.tasks.filter((_, i) => i !== taskIndex);

        const newCounts = {
          active: updatedTasks.filter(t => t.active).length,
          newTask: updatedTasks.filter(t => t.newTask).length,
          completed: updatedTasks.filter(t => t.completed).length,
          failed: updatedTasks.filter(t => t.failed).length
        };

        return {
          ...emp,
          tasks: updatedTasks,
          taskCounts: newCounts
        };
      }

      return emp;
    });

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    const updatedEmployee = updatedEmployees.find(
      e => e.email === employee.email
    );

    setEmployee(updatedEmployee);
  };

  const dashboardStyle = {
    background: "linear-gradient(135deg, #0f172a, #000000)",
    minHeight: "100vh",
    padding: "40px",
    color: "white",
    fontFamily: "sans-serif"
  };

  const glassCard = {
    backdropFilter: "blur(15px)",
    background: "rgba(255, 255, 255, 0.08)",
    borderRadius: "20px",
    padding: "25px",
    border: "1px solid rgba(255,255,255,0.15)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
    marginBottom: "30px"
  }

  const logoutButtonStyle = {
    background: "rgba(239,68,68,0.8)",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    marginTop: "20px"
  }

  return (
    <div style={dashboardStyle}>
      
      <div style={glassCard}>
        <h2 style={{ margin: 0 }}>Welcome</h2>
        <h1 style={{ margin: "5px 0" }}>{employee.email}</h1>
      </div>

      <TaskListNumbers data={employee} />

      <TaskList 
        data={employee}
        updateTaskStatus={updateTaskStatus}
        deleteTask={deleteTask}
      />

      <button style={logoutButtonStyle} onClick={handleLogout}>
        Logout
      </button>
    </div>
  )
}

export default EmployeeDashboard
