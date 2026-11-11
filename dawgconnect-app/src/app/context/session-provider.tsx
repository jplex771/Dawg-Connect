
"use client";

import { createContext, useContext, useState } from "react";

type SessionUser = {
    firstName?: string;
    lastName?: string;
    username?: string;
    email: string;
};

type SessionContextType = {
    isLoggedIn: boolean;
    user: SessionUser | null;
    login: (user: SessionUser) => void;
    logout: () => void;
};

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [user, setUser] = useState<SessionUser | null>(null);

    const login = (userInfo: SessionUser) => {
        setUser(userInfo);
        setIsLoggedIn(true);
    };

    const logout = () => {
        setUser(null);
        setIsLoggedIn(false);
    };

    return (
        <SessionContext.Provider
            value={{
                isLoggedIn,
                user,
                login,
                logout
            }}
        >
            {children}
        </SessionContext.Provider>
    );
}

export function useSessionContext() {
    const context = useContext(SessionContext);

    if (!context) {
        throw new Error("useSession must be used within a SessionProvider");
    }

    return context;
}
