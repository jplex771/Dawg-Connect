
"use client";

import { createContext, useContext, useState } from "react";

type SessionUser = {
    firstName?: string; // Remove this
    lastName?: string; // Remove this
    username?: string;
    email: string;
};

type SessionContextType = {
    isLoggedIn: boolean;
    user: SessionUser | null;
    login: (user: SessionUser) => void;
    logout: () => void;
    currentPage: string
    updateCurrentPage: (page: string) => void;
    //getCurrentPost: (id: string) => void;
};

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [user, setUser] = useState<SessionUser | null>(null);
    const [currentPage, setCurrentPage] = useState("");

    const login = (userInfo: SessionUser) => { // Remove this (replace all instances wit doCredentialLogin)
        setUser(userInfo);
        setIsLoggedIn(true);
    };

    const logout = () => { // Remove this (replace all instances with calls to doLogout)
        setUser(null);
        setIsLoggedIn(false);
        // Transition to only this
    };

    const updateCurrentPage = (page: string) => {
        setCurrentPage(page);
    };

    //const getCurr

    return (
        <SessionContext.Provider
            value={{
                isLoggedIn,
                user,
                login,
                logout,
                currentPage,
                updateCurrentPage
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
