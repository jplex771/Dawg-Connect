
"use client";

import {
    createContext,
    useContext,
    useState
} from "react";

import {
    SessionProvider as AuthSessionProvider,
    useSession
} from "next-auth/react";

import type { Session } from "next-auth";

type SessionUser = {
    name?: string;
    username?: string;
    email?: string;
};

type SessionContextType = {
    isLoggedIn: boolean;
    isLoading: boolean;
    user: SessionUser | null;
    currentPage: string;
    updateCurrentPage: (page: string) => void;
};

const SessionContext = createContext<SessionContextType | undefined>(
    undefined
);

function SessionContextWrapper({
    children
}: {
    children: React.ReactNode;
}) {
    const { data: session, status } = useSession();
    const [currentPage, setCurrentPage] = useState("");

    const isLoggedIn = status === "authenticated";
    const isLoading = status === "loading";

    const user: SessionUser | null = session?.user
        ? {
            name: session.user.name ?? undefined,
            username: (session.user as Session["user"] & {
                username?: string;
            }).username,
            email: session.user.email ?? undefined,
        }
        : null;

    return (
        <SessionContext.Provider
            value={{
                isLoggedIn,
                isLoading,
                user,
                currentPage,
                updateCurrentPage: setCurrentPage
            }}
        >
            {children}
        </SessionContext.Provider>
    );
}

export function SessionProvider({
    children,
    session = null
}: {
    children: React.ReactNode;
    session?: Session | null;
}) {
    return (
        <AuthSessionProvider session={session}>
            <SessionContextWrapper>
                {children}
            </SessionContextWrapper>
        </AuthSessionProvider>
    );
}

export function useSessionContext() {
    const context = useContext(SessionContext);

    if (!context) {
        throw new Error(
            "useSessionContext must be used within a SessionProvider"
        );
    }

    return context;
}
