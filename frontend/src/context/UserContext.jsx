import React from "react";
import { API_PATHS } from "../utils/apiPaths";
import { createContext, useState, useEffect } from "react";
import  axiosInstance  from "../utils/axiosInstance";

export const userContext = createContext();
console.log("UserContext.jsx charge ")

const UserProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) return

        const accessToken = localStorage.getItem('token');
        console.log("Token trouve:", accessToken)
        if (!accessToken) {
            console.log("Aucun token trouve")
            setLoading(false);
            return;
        }
        const fetchUser = async () => {
            try {
                console.log("recuperation du profil")
                const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE, {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                });
                console.log("profil recupere: ", response.data)
                setUser(response.data);
            } catch (error) {
                console.error("User not authenticated", error);
                clearUser()
            }
            finally {
                setLoading(false);
            }
        };
        fetchUser();

    }, []);

    const updateUser = (userData) => {
        setUser(userData);
        localStorage.setItem('token', userData.token);
        setLoading(false);
    }

    const clearUser = () => {
        setUser(null);
        localStorage.removeItem('token');
    }

    return (
        <userContext.Provider value={{user, loading, updateUser, clearUser}}>
            {children}
        </userContext.Provider>
    )
}

export default UserProvider;