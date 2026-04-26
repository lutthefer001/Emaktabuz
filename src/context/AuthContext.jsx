import React, { createContext, useContext, useState } from 'react';
import { useData } from './DataContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // null means not logged in
    const { users } = useData();

    const login = (username, password) => {
        const foundUser = users.find(u => u.username === username && u.password === password);
        if (foundUser) {
            setUser({ id: foundUser.id, role: foundUser.role, name: foundUser.name, username: foundUser.username });
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
    };

    const updateProfile = (name) => {
        if (user) {
            setUser({ ...user, name });
        }
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
