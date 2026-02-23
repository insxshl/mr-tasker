import { createContext, useEffect, useState } from "react";
import { setLocalStorage, getLocalStorage } from "../utils/LocalStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [userData, setUserData] = useState(null);

  useEffect(() => {

    if (!localStorage.getItem("employees")) {
      setLocalStorage();
    }

    const data = getLocalStorage();
    setUserData(data);

  }, []);

  if (!userData) {
    return <h2 style={{textAlign:"center"}}>Loading...</h2>
  }

  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
