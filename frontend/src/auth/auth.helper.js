// Save login data
export const doLoginLocalStorage = (response) => {
    const data = response.data || response;

    localStorage.setItem(
        "orderflow_token",
        data.accessToken
    );

    localStorage.setItem(
        "orderflow_refresh_token",
        data.refreshToken
    );

    localStorage.removeItem("userData");
    localStorage.removeItem("orderflow_user");
};



// Get user details
export const getDataFromLocalStorage = () => {

    const data = localStorage.getItem("orderflow_user");

    if (!data) return null;

    try {
        return JSON.parse(data);
    } catch (error) {
        localStorage.removeItem("orderflow_user");
        return null;
    }
};


// Get user
export const getUserFromLocalStorage = () => {
    return getDataFromLocalStorage();
};



export const saveTokenToLocalStorage = (
    accessToken,
    refreshToken
) => {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
};

export const getTokenFromLocalStorage = () => {
    return localStorage.getItem("accessToken");
};

export const getRefreshTokenFromLocalStorage = () => {
    return localStorage.getItem("refreshToken");
};


// Check login
export const getLoggedIn = () => {
    return !!getTokenFromLocalStorage();
};


// Check admin
export const isAdminUser = () => {

    const user = getUserFromLocalStorage();

    return user?.roles?.some(
        (role) => role.roleName === "ROLE_ADMIN"
    ) || false;
};


// Logout
export const doLogoutFromLocalStorage = () => {

    localStorage.removeItem("orderflow_token");
    localStorage.removeItem("orderflow_refresh_token");
    localStorage.removeItem("orderflow_user");
    localStorage.removeItem("userData");
};