import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const STORAGE_KEY = 'jilva-user-email';

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const email = localStorage.getItem(STORAGE_KEY);
    return email ? { email } : null;
  });

  const value = useMemo(
    () => ({
      user,
      signIn: (email) => {
        const account = { email: email.trim() };
        localStorage.setItem(STORAGE_KEY, account.email);
        setUser(account);
      },
      signOut: () => {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
      },
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider.');
  return context;
}

export { AuthProvider, useAuth };
