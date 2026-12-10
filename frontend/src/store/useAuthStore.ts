import { create } from 'zustand';

interface User {
    id: string;
    email: string;
    role: string;
    name?: string;
    avatar?: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    login: (user: User, token: string) => void;
    logout: () => void;
}

const savedUser = localStorage.getItem('user');

export const useAuthStore = create<AuthState>((set) => {
    const syncFromStorage = (event: StorageEvent) => {
        if (event.key === 'token' || event.key === 'user') {
            const token = localStorage.getItem('token');
            const rawUser = localStorage.getItem('user');
            set({ token, user: rawUser ? JSON.parse(rawUser) : null });
        }
    };

    window.addEventListener('storage', syncFromStorage);

    return {
        user: savedUser ? JSON.parse(savedUser) : null,
        token: localStorage.getItem('token'),
        login: (user, token) => {
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            set({ user, token });
        },
        logout: () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            set({ user: null, token: null });
        },
    };
});
