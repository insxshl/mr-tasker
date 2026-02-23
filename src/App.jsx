import { useState, useContext, useEffect } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const { employees, admin } = useContext(AuthContext);
  const [userRole, setUserRole] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (storedUser) {
      if (storedUser.role === "admin") {
        setUserRole("admin");
      }

      if (storedUser.role === "employee") {
        const employee = employees.find(
          e => e.email === storedUser.email
        );

        if (employee) {
          setUserRole("employee");
          setLoggedInUserData(employee);
        }
      }
    }
  }, [employees]);

  const handleLogin = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    const adminUser = admin.find(
      a => a.email.toLowerCase() === cleanEmail && a.password === cleanPassword
    );

    if (adminUser) {
      setUserRole("admin");
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "admin" })
      );
      return;
    }

    const employee = employees.find(
      e => e.email.toLowerCase() === cleanEmail && e.password === cleanPassword
    );

    if (employee) {
      setUserRole("employee");
      setLoggedInUserData(employee);
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "employee",
          email: employee.email
        })
      );
      return;
    }

    alert("Invalid Credentials");
  };

  const handleLogout = () => {
    setUserRole(null);
    setLoggedInUserData(null);
    localStorage.removeItem("loggedInUser");
  };

  return (
    <>
      {!userRole && <Login handleLogin={handleLogin} />}

      {userRole === "admin" && (
        <AdminDashboard handleLogout={handleLogout} />
      )}

      {userRole === "employee" && (
        <EmployeeDashboard
          data={loggedInUserData}
          handleLogout={handleLogout}
        />
      )}
    </>
  )
}

export default App
