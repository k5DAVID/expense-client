import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }){
    const [token, setToken] = useState(localStorage.getItem('token') || '')

    function saveToken(newToken) {
        localStorage.setItem('token', newToken)
        setToken(newToken)
    }
    function clearToken() {
        localStorage.removeItem('token')
        setToken('')
    }
    return(
        <AuthContext.Provider value={{ token, saveToken, clearToken }}>
            {children}
        </AuthContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    return useContext(AuthContext)
}