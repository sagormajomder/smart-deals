import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
} from 'firebase/auth';
import { createContext, use, useEffect, useState } from 'react';
import auth from './../firebase/firebase.config';

const AuthContext = createContext(null);

const googleProvider = new GoogleAuthProvider();
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  console.log(user);

  function googleLoginIn() {
    setIsLoading(true);
    return signInWithPopup(auth, googleProvider);
  }

  useEffect(function () {
    onAuthStateChanged(auth, currentUser => {
      if (currentUser) {
        setUser(currentUser);
      }
      setIsLoading(false);
    });
  }, []);

  return (
    <AuthContext
      value={{ googleLoginIn, isLoading, setIsLoading, user, setUser }}>
      {children}
    </AuthContext>
  );
}

function useAuth() {
  const context = use(AuthContext);
  if (context === null)
    throw new Error('Auth Context is used outside of Auth Provider');

  return context;
}

export { AuthProvider, useAuth };
