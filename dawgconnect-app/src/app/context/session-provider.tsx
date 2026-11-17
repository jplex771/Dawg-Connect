"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getSession } from "next-auth/react";

type SessionUser = {
    username?: string;
    email: string;
};

type SessionContextType = {
    isLoggedIn: boolean;
    isLoading: boolean; // true until we know whether someone is logged in
    user: SessionUser | null;
    login: (user: SessionUser) => void;
    logout: () => void;
    currentPage: string
    updateCurrentPage: (page: string) => void;
};

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<SessionUser | null>(null);
    const [currentPage, setCurrentPage] = useState("");
    const pathname = usePathname();

    // The NextAuth session cookie is the source of truth. Check it on first load and
    // on every page change, so a refresh, a typed URL, or a login/logout redirect
    // all show the right state.
    useEffect(() => {
        let ignore = false;
        // A broken auth endpoint should not permanently hide the navigation.
        const sessionRequest = getSession();
        const timeout = new Promise<null>((resolve) => {
            window.setTimeout(() => resolve(null), 5000);
        });

        Promise.race([sessionRequest, timeout])
            .then((session) => {
                if (ignore) return;
                if (session?.user?.email) {
                    setUser({ username: session.user.name ?? undefined, email: session.user.email });
                    setIsLoggedIn(true);
                } else {
                    setUser(null);
                    setIsLoggedIn(false);
                }
            })
            .catch(() => {
                if (!ignore) {
                    setUser(null);
                    setIsLoggedIn(false);
                }
            })
            .finally(() => {
                if (!ignore) setIsLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, [pathname]);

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

    return (
        <SessionContext.Provider
            value={{
                isLoggedIn,
                isLoading,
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
