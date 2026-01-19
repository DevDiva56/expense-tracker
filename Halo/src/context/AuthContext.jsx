import { Children, createContext, useState } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({Children}) =>{

    const [user, setUser] = useState(null)
    const[token, setToken] = useState(localStorage.getItem("token")|| null)

    const loginUser = (userData, token)=> {

        setUser(userData)
        setToken(token)
        localStorage.setItem ("token ", token)
    }

    const logoutUser = () =>{

        setUser(null)
        setToken (null)
        localStorage.removeItem ("token")
    }

    return (<AuthContext.Provider value={{ user, token, loginUser, logoutUser }}>
            {Children}
        </AuthContext.Provider>
        )
}