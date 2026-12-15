export interface User {
    id: string;
    name: string;
    email: string;
    role: "admin" | "user";
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
}

export interface AuthResponse {
    status: boolean;
    message: string;
    token: string;
    user: User;
}