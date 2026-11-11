"use client"

import { createContext, useContext, useState } from 'react'

type SessionContextType = {
    isLoggedIn: boolean;
    login: () => void;
    logout: () => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
    const [ isLoggedIn, setIsLoggedIn ] = useState<boolean>(false);

    const login = () => setIsLoggedIn(true);
    const logout = () => setIsLoggedIn(false);

    return (
        <SessionContext.Provider value={{isLoggedIn, login, logout}}>
            <div>
                {children}
            </div>
        </SessionContext.Provider>
    )
}

export function useSessionContext() {
    const context = useContext(SessionContext);
    if (!context) {
        throw new Error('useSession must be used within a SessionProvider');
    }
    
    return context;
}