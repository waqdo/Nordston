// src/context/AuthContext.js

import React, { createContext, useState, useEffect, useContext } from 'react';
import auth from '@react-native-firebase/auth';

// 1. Create the Context object
export const AuthContext = createContext({
  user: null, // Stores the Firebase user object (or null if logged out)
  loading: true, // Tracks initial loading state (checking auth status)
  login: () => {}, // Placeholder for login function
  logout: () => {}, // Placeholder for logout function
});

// 2. Create the Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Handle user state changes
  function onAuthStateChanged(user) {
    setUser(user);
    if (loading) {
      setLoading(false);
    }
  }

  useEffect(() => {
    // This listener is crucial. It subscribes to the user's auth status.
    const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    
    // Cleanup the subscription when the component unmounts
    return subscriber; 
  }, []);

  // You can expose Firebase functions directly here for simplicity
  const authContextValue = {
    user,
    loading,
    // We export the entire Firebase auth object for use in other components
    auth, 
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Custom hook for easy access
export const useAuth = () => useContext(AuthContext);