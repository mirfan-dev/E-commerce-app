
import { useEffect, useState } from "react";
import UserContext from "./user.context";

import {
    doLoginLocalStorage,
    doLogoutFromLocalStorage,
    getDataFromLocalStorage,
    getLoggedIn,
    isAdminUser
} from "../auth/auth.helper";


const UserProvider = ({ children }) => {

    const [isLogin, setIsLogin] = useState(false);
    const [userData, setUserData] = useState(null);
    const [adminData, setAdminData] = useState(false);


    // Load data when application starts
    useEffect(() => {

        const data = getDataFromLocalStorage();

        setIsLogin(getLoggedIn());

        setUserData(data);

        setAdminData(isAdminUser());

    }, []);


    // Login
    const doLogin = (data) => {

        doLoginLocalStorage(data);

        const storedData = getDataFromLocalStorage();

        setIsLogin(getLoggedIn());

        setUserData(storedData);

        setAdminData(isAdminUser());
    };


    // Update user details in context
    const updateUserData = (user) => {

        const data = getDataFromLocalStorage();

        if (!data) {
            return;
        }

        const updatedData = {
            ...data,
            user: user
        };

        localStorage.setItem(
            "userData",
            JSON.stringify(updatedData)
        );

        setUserData(updatedData);

        setAdminData(
            user?.roles?.some(
                (role) => role.roleName === "ROLE_ADMIN"
            ) || false
        );
    };


    // Logout
    const doLogout = () => {

        doLogoutFromLocalStorage();

        setIsLogin(false);

        setUserData(null);

        setAdminData(false);
    };


    return (
        <UserContext.Provider
            value={{
                userData,
                setUserData,
                isLogin,
                setIsLogin,
                adminData,
                login: doLogin,
                logout: doLogout,
                updateUserData
            }}
        >
            {children}
        </UserContext.Provider>
    );
};


export default UserProvider;
