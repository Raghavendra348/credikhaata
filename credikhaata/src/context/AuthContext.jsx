import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  const signup = (userData) => {
    const existingUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    // check duplicate email
    const alreadyExists = existingUsers.find(
      (item) => item.email === userData.email
    );

    if (alreadyExists) {
      return {
        success: false,
        message: "Email already exists",
      };
    }

    const updatedUsers = [
      ...existingUsers,
      {
        id: Date.now(),
        ...userData,
      },
    ];

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    return {
      success: true,
      message: "Signup successful",
    };
  };

  // LOGIN
  const login = (email, password) => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const matchedUser = users.find(
      (item) =>
        item.email === email &&
        item.password === password
    );

    if (matchedUser) {
      setUser(matchedUser);

      localStorage.setItem(
        "user",
        JSON.stringify(matchedUser)
      );

      return {
        success: true,
      };
    }

    return {
      success: false,
      message: "Invalid credentials",
    };
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};