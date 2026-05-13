import { createContext, useEffect, useState } from "react";

import { onAuthStateChanged, signOut } from "firebase/auth";

import { auth } from "../firebase/firebaseConfig";

// Create Context
export const AuthContext = createContext();

// Provider
export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {

        setUser(currentUser);

        setLoading(false);
      }
    );

    return () => unsubscribe();

  }, []);

  // Logout Function
  const logout = async () => {

    try {

      await signOut(auth);

      console.log("Logged Out");

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <AuthContext.Provider
      value={{
        user,
        loading,
        logout
      }}
    >

      {!loading && children}

    </AuthContext.Provider>
  );
}

export default AuthProvider;