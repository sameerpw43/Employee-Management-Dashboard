import { createContext, useContext, useState, useEffect } from 'react';
import { mockCredentials } from '../data/mockData';

const AuthContext = createContext(null);

const STORAGE_KEY = 'emp_dashboard_auth';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for existing session on mount
    useEffect(() => {
        const storedAuth = localStorage.getItem(STORAGE_KEY);
        if (storedAuth) {
            try {
                const parsed = JSON.parse(storedAuth);
                setUser(parsed);
            } catch (e) {
                localStorage.removeItem(STORAGE_KEY);
            }
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        return new Promise((resolve, reject) => {
            // Simulate API delay
            setTimeout(() => {
                if (
                    email.toLowerCase() === mockCredentials.email.toLowerCase() &&
                    password === mockCredentials.password
                ) {
                    const userData = {
                        email: mockCredentials.email,
                        name: mockCredentials.name,
                        loginTime: new Date().toISOString(),
                    };
                    setUser(userData);
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
                    resolve(userData);
                } else {
                    reject(new Error('Invalid email or password'));
                }
            }, 500); // Simulate network delay
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
    };

    const value = {
        user,
        isAuthenticated: !!user,
        loading,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
