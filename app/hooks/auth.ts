import { useState, useEffect } from 'react';
import axios from 'axios';

interface User {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    createdAt: string;
    updatedAt: string;
}

const api = axios.create({
    baseURL: 'https://salamanda-backend.onrender.com/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
    (config) => {
        const authToken = localStorage.getItem('authToken');
        if (authToken) {
            config.headers.Authorization = `Bearer ${authToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            window.location.reload(); // Force reload to show login
        }
        return Promise.reject(error);
    }
);

export const useAuth = () => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const validateToken = async (): Promise<boolean> => {
        const authToken = localStorage.getItem('authToken');
        if (!authToken) {
            return false;
        }

        try {
            const response = await api.get('/auth/me');
            const userData = response.data;
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
            return true;
        } catch (error) {
            console.error('Token validation error:', error);
            return false;
        }
    };

    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            const response = await fetch('https://salamanda-backend.onrender.com/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                const token = data.data?.token;
                const user = data.data?.user;

                if (token && user) {
                    localStorage.setItem('authToken', token);
                    localStorage.setItem('user', JSON.stringify(user));
                    setIsLoggedIn(true);
                    setUser(user);
                    return { success: true, user };
                } else {
                    return { success: false, error: 'Authentication data missing' };
                }
            } else {
                if (data.errors && Array.isArray(data.errors)) {
                    const errorMessages = data.errors.map((error: any) =>
                        `${error.field}: ${error.errors.join(', ')}`
                    ).join('\n');
                    return { success: false, error: `Validation failed:\n${errorMessages}` };
                } else {
                    return { success: false, error: data.message || 'Login failed' };
                }
            }
        } catch (error) {
            console.error('Error logging in:', error);
            return { success: false, error: 'Error logging in. Please try again.' };
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        setIsLoggedIn(false);
        setUser(null);
    };

    useEffect(() => {
        const checkAuth = async () => {
            const authToken = localStorage.getItem('authToken');
            const savedUser = localStorage.getItem('user');

            if (authToken && savedUser) {
                try {
                    const isValid = await validateToken();
                    if (isValid) {
                        setIsLoggedIn(true);
                        setUser(JSON.parse(savedUser));
                    } else {
                        logout();
                    }
                } catch (error) {
                    console.error('Auth check error:', error);
                    logout();
                }
            }
            setIsLoading(false);
        };

        checkAuth();
    }, []);

    return {
        user,
        isLoggedIn,
        isLoading,
        login,
        logout,
        api, // Export the configured axios instance
    };
};